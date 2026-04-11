from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import math
import datetime
import plaid
from plaid.api import plaid_api
from plaid.model.transactions_get_request import TransactionsGetRequest
from plaid.model.transactions_get_request_options import TransactionsGetRequestOptions
from plaid.configuration import Configuration
from plaid.api_client import ApiClient

app = Flask(__name__)
CORS(app)

# ============================================================
# DATABASE SETUP
# ============================================================
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///roundup.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)

class Transaction(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    transaction_id = db.Column(db.String(100), unique=True, nullable=False)
    name = db.Column(db.String(200))
    amount = db.Column(db.Float)
    roundup = db.Column(db.Float)
    date = db.Column(db.String(50))
    category = db.Column(db.String(100))
    status = db.Column(db.String(50), default="pending")  # pending, transferred

with app.app_context():
    db.create_all()

# ============================================================
# PLAID CONFIGURATION
# ============================================================
configuration = Configuration(
    host=plaid.Environment.Sandbox,
    api_key={
        "clientId": "67f1ccc9b76f9a002352f419",
        "secret": "8942986d07a6f8121d053157f45622",
    }
)
api_client = ApiClient(configuration)
plaid_client = plaid_api.PlaidApi(api_client)

# Store access token in memory
user_access_tokens = {}

# ============================================================
# ENDPOINTS
# ============================================================

@app.route("/plaid/store_token", methods=["POST"])
def store_token():
    try:
        data = request.get_json()
        public_token = data["public_token"]
        user_id = data.get("user_id", "default_user")

        from plaid.model.item_public_token_exchange_request import ItemPublicTokenExchangeRequest
        exchange_request = ItemPublicTokenExchangeRequest(public_token=public_token)
        response = plaid_client.item_public_token_exchange(exchange_request)
        access_token = response["access_token"]
        user_access_tokens[user_id] = access_token

        return jsonify({"success": True})
    except Exception as e:
        print("STORE TOKEN ERROR:", str(e))
        return jsonify({"error": str(e)}), 400


@app.route("/plaid/webhook", methods=["POST"])
def plaid_webhook():
    try:
        data = request.get_json()
        webhook_type = data.get("webhook_type")
        webhook_code = data.get("webhook_code")

        print(f"Webhook received: {webhook_type} - {webhook_code}")

        if webhook_type == "TRANSACTIONS" and webhook_code in ["INITIAL_UPDATE", "DEFAULT_UPDATE"]:
            access_token = user_access_tokens.get("default_user")
            if not access_token:
                return jsonify({"error": "No access token found"}), 400

            end_date = datetime.date.today()
            start_date = end_date - datetime.timedelta(days=30)

            txn_request = TransactionsGetRequest(
                access_token=access_token,
                start_date=start_date,
                end_date=end_date,
                options=TransactionsGetRequestOptions(count=50)
            )
            txn_response = plaid_client.transactions_get(txn_request)
            transactions = txn_response["transactions"]

            for txn in transactions:
                existing = Transaction.query.filter_by(
                    transaction_id=txn["transaction_id"]
                ).first()
                if existing:
                    continue

                amount = txn["amount"]
                if amount <= 0:
                    continue

                roundup = round(math.ceil(amount) - amount, 2)
                if roundup == 0:
                    roundup = 1.00

                new_txn = Transaction(
                    transaction_id=txn["transaction_id"],
                    name=txn.get("name", "Unknown"),
                    amount=amount,
                    roundup=roundup,
                    date=str(txn.get("date", "")),
                    category=txn.get("category", ["Uncategorized"])[0],
                    status="pending"
                )
                db.session.add(new_txn)

            db.session.commit()

        return jsonify({"status": "ok"})
    except Exception as e:
        print("WEBHOOK ERROR:", str(e))
        return jsonify({"error": str(e)}), 400


@app.route("/roundup/history", methods=["GET"])
def roundup_history():
    try:
        transactions = Transaction.query.order_by(Transaction.id.desc()).limit(50).all()
        total_saved = sum(t.roundup for t in transactions if t.status == "transferred")
        total_pending = sum(t.roundup for t in transactions if t.status == "pending")

        return jsonify({
            "transactions": [
                {
                    "id": t.id,
                    "name": t.name,
                    "amount": t.amount,
                    "roundup": t.roundup,
                    "date": t.date,
                    "category": t.category,
                    "status": t.status
                }
                for t in transactions
            ],
            "total_saved": round(total_saved, 2),
            "total_pending": round(total_pending, 2)
        })
    except Exception as e:
        print("HISTORY ERROR:", str(e))
        return jsonify({"error": str(e)}), 400


@app.route("/roundup/simulate", methods=["POST"])
def simulate_roundup():
    """Simulate a transaction for sandbox testing"""
    try:
        data = request.get_json()
        amount = float(data.get("amount", 0))
        name = data.get("name", "Test Transaction")
        category = data.get("category", "Shopping")

        if amount <= 0:
            return jsonify({"error": "Amount must be greater than 0"}), 400

        roundup = round(math.ceil(amount) - amount, 2)
        if roundup == 0:
            roundup = 1.00

        new_txn = Transaction(
            transaction_id=f"sandbox_{datetime.datetime.now().timestamp()}",
            name=name,
            amount=amount,
            roundup=roundup,
            date=str(datetime.date.today()),
            category=category,
            status="pending"
        )
        db.session.add(new_txn)
        db.session.commit()

        return jsonify({
            "success": True,
            "transaction": {
                "name": name,
                "amount": amount,
                "roundup": roundup,
                "status": "pending"
            }
        })
    except Exception as e:
        print("SIMULATE ERROR:", str(e))
        return jsonify({"error": str(e)}), 400


@app.route("/roundup/transfer", methods=["POST"])
def transfer_roundups():
    """Mark pending round-ups as transferred. Optionally filter by categories."""
    try:
        data = request.get_json() or {}
        categories = data.get("categories")  # list or None (None = transfer all)

        query = Transaction.query.filter_by(status="pending")
        if categories:
            query = query.filter(Transaction.category.in_(categories))

        pending = query.all()
        total = sum(t.roundup for t in pending)

        for t in pending:
            t.status = "transferred"
        db.session.commit()

        return jsonify({
            "success": True,
            "amount_transferred": round(total, 2),
            "transactions_processed": len(pending)
        })
    except Exception as e:
        print("TRANSFER ERROR:", str(e))
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    app.run(port=5001, debug=True)