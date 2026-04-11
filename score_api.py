from flask import Flask, request, jsonify
from flask_cors import CORS
import plaid
from plaid.api import plaid_api
from plaid.model.link_token_create_request import LinkTokenCreateRequest
from plaid.model.link_token_create_request_user import LinkTokenCreateRequestUser
from plaid.model.item_public_token_exchange_request import ItemPublicTokenExchangeRequest
from plaid.model.accounts_balance_get_request import AccountsBalanceGetRequest
from plaid.model.identity_get_request import IdentityGetRequest
from plaid.model.transactions_get_request import TransactionsGetRequest
from plaid.configuration import Configuration
from plaid.api_client import ApiClient
import datetime
from plaid.model.country_code import CountryCode
from plaid.model.products import Products


# Plaid configuration
configuration = Configuration(
    host=plaid.Environment.Sandbox,
    api_key={
        "clientId": "67f1ccc9b76f9a002352f419",
        "secret": "8942986d07a6f8121d053157f45622",
    }
)
api_client = ApiClient(configuration)
plaid_client = plaid_api.PlaidApi(api_client)

app = Flask(__name__)
CORS(app)

# ============================================================
# SCORING ENGINE (copied from your original script)
# ============================================================

class UserScoreCalculator:
    def __init__(self, responses):
        self.r = responses

    def calculate_all(self):
        affordability = (
            0.40 * self.map_budget() +
            0.35 * self.map_monthly() +
            0.25 * self.map_risk_conservative()
        )
        growth = (
            0.45 * self.map_investment() +
            0.35 * self.map_timeline() +
            0.20 * self.map_risk_growth()
        )
        rentability = (
            0.50 * self.map_rental() +
            0.30 * self.map_primary_rent() +
            0.20 * self.map_budget_pressure()
        )
        school = (
            0.50 * self.map_school() +
            0.30 * self.map_timeline() +
            0.20 * self.map_budget_stability()
        )
        weights = self.calculate_weights()
        final_score = (
            weights[0] * affordability +
            weights[1] * growth +
            weights[2] * rentability +
            weights[3] * school
        )
        return {
            "affordability": round(affordability, 2),
            "growth": round(growth, 2),
            "rentability": round(rentability, 2),
            "school_quality": round(school, 2),
            "final_score": round(final_score, 2)
        }

    def map_budget(self):
        return {1:30,2:50,3:70,4:85,5:100}[self.r["budget"]]

    def map_monthly(self):
        return {1:40,2:60,3:80,4:100}[self.r["monthly"]]

    def map_risk_conservative(self):
        return {1:85,2:70,3:60}[self.r["risk"]]

    def map_risk_growth(self):
        return {1:40,2:70,3:100}[self.r["risk"]]

    def map_investment(self):
        return {1:10,2:40,3:60,4:80,5:100}[self.r["lean"]]

    def map_timeline(self):
        return {1:30,2:50,3:70,4:90}[self.r["timeline"]]

    def map_rental(self):
        return {1:0,2:60,3:100}[self.r["rental"]]

    def map_primary_rent(self):
        return {1:50,2:100,3:30}[self.r["primary"]]

    def map_budget_pressure(self):
        return {1:100,2:75,3:50,4:25,5:10}[self.r["budget"]]

    def map_school(self):
        return {1:20,2:60,3:100}[self.r["school"]]

    def map_budget_stability(self):
        return {1:40,2:55,3:70,4:85,5:100}[self.r["budget"]]

    def calculate_weights(self):
        base = {
            1: (0.40,0.25,0.15,0.20),
            2: (0.20,0.40,0.35,0.05),
            3: (0.35,0.20,0.30,0.15)
        }
        w = list(base[self.r["primary"]])
        priority = self.r["priority"]
        if priority == 1:
            w[2] += 0.10
            w[1] -= 0.05
        elif priority == 2:
            w[1] += 0.10
            w[2] -= 0.05
        elif priority == 3:
            w[3] += 0.10
            w[1] -= 0.05
        total = sum(w)
        return [x/total for x in w]


# ============================================================
# MAPPING HELPER (translates frontend data to scorer keys)
# ============================================================

def map_frontend_to_scores(data):
    # Map primary reason (string -> 1, 2, 3)
    primary_map = {
        "personal residence": 1,
        "investment property": 2,
        "vacation home": 3
    }
    primary = primary_map.get(data.get("primary", ""), 1)

    # Map budget comfort (string -> 1-5)
    budget_map = {
        "very tight": 1,
        "somewhat tight": 2,
        "comfortable": 3,
        "flexible": 4,
        "very flexible": 5
    }
    budget = budget_map.get(data.get("budget", ""), 3)

    # Map monthly range (string -> 1-4)
    monthly_map = {
        "<1500": 1,
        "1500-2500": 2,
        "2500-3500": 3,
        "3500+": 4
    }
    monthly = monthly_map.get(data.get("monthly", ""), 2)

    # Map risk tolerance (string -> 1-3)
    risk_map = {
        "conservative": 1,
        "moderate": 2,
        "aggressive": 3
    }
    risk = risk_map.get(data.get("risk", ""), 2)

    # Map priority (string -> 1-3)
    priority_map = {
        "strong rental income": 1,
        "high long-term price growth": 2,
        "best lifestyle fit": 3
    }
    priority = priority_map.get(data.get("priority", ""), 2)

    # Map timeline (string -> 1-4)
    timeline_map = {
        "<3": 1,
        "3-5": 2,
        "5-10": 3,
        "10+": 4
    }
    timeline = timeline_map.get(data.get("timeline", ""), 2)

    # Map school importance (string -> 1-3)
    school_map = {
        "not important": 1,
        "nice to have": 2,
        "very important": 3
    }
    school = school_map.get(data.get("school", ""), 1)

    # Map lifestyle vs investment lean (string -> 1-5)
    lean_map = {
        "purely lifestyle": 1,
        "primarily lifestyle": 2,
        "balanced": 3,
        "primarily investment": 4,
        "purely financial": 5
    }
    lean = lean_map.get(data.get("lean", ""), 3)

    # Map rental intent (string -> 1-3)
    rental_map = {
        "never": 1,
        "maybe": 2,
        "yes": 3
    }
    rental = rental_map.get(data.get("rental", ""), 1)

    return {
        "budget": budget,
        "monthly": monthly,
        "risk": risk,
        "primary": primary,
        "timeline": timeline,
        "school": school,
        "lean": lean,
        "rental": rental,
        "priority": priority
    }


# ============================================================
# API ENDPOINT
# ============================================================

@app.route("/score", methods=["POST"])
def score():
    data = request.get_json()
    try:
        responses = map_frontend_to_scores(data)
        calc = UserScoreCalculator(responses)
        results = calc.calculate_all()
        return jsonify(results)
    except Exception as e:
        return jsonify({"error": str(e)}), 400
    
# ============================================================
# PLAID ENDPOINTS
# ============================================================

@app.route("/plaid/create_link_token", methods=["POST"])
def create_link_token():
    try:
        req = LinkTokenCreateRequest(
            products=[Products("transactions"), Products("identity")],
            client_name="BudgetBuddy",
            country_codes=[CountryCode("US")],
            language="en",
            user=LinkTokenCreateRequestUser(client_user_id="user-sandbox-123")
        )
        response = plaid_client.link_token_create(req)
        return jsonify({"link_token": response["link_token"]})
    except Exception as e:
        print("PLAID ERROR:", str(e))
        return jsonify({"error": str(e)}), 400


@app.route("/plaid/exchange_token", methods=["POST"])
def exchange_token():
    try:
        public_token = request.get_json()["public_token"]
        exchange_request = ItemPublicTokenExchangeRequest(public_token=public_token)
        response = plaid_client.item_public_token_exchange(exchange_request)
        access_token = response["access_token"]

        # Fetch balance data
        balance_request = AccountsBalanceGetRequest(access_token=access_token)
        balance_response = plaid_client.accounts_balance_get(balance_request)
        accounts = balance_response["accounts"]

        # Calculate total available balance across accounts
        total_balance = sum(
            float(a["balances"]["available"] or 0)
            for a in accounts
        )

        # Fetch identity/income data
        identity_request = IdentityGetRequest(access_token=access_token)
        identity_response = plaid_client.identity_get(identity_request)

        return jsonify({
            "access_token": access_token,
            "total_balance": round(total_balance, 2),
            "accounts": [
                {
                    "name": a["name"],
                    "type": str(a["type"]),
                    "balance": float(a["balances"]["available"] or 0)
                }
                for a in accounts
            ]
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    app.run(port=5000, debug=True)