import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

const useGoBack = () => {
  const navigate = useNavigate();

  const goBack = useCallback(() => {
    if (typeof window !== "undefined") {
      const historyState = window.history.state;

      if (
        historyState &&
        typeof historyState.idx === "number" &&
        historyState.idx > 0
      ) {
        navigate(-1);
        return;
      }
    }

    navigate("/", { replace: true });
  }, [navigate]);

  return goBack;
};

export default useGoBack;