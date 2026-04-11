import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function Quiz() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/fpq", { replace: true });
  }, [navigate]);

  return null;
}