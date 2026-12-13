import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { defaults } from "./plan";
const Context = createContext(null);
export const useFitness = () => useContext(Context);
export function FitnessProvider({ children }) {
  const [ready, setReady] = useState(false),
    [profile, setProfile] = useState(null),
    [history, setHistory] = useState([]),
    [active, setActive] = useState(null),
    [foodLog, setFoodLog] = useState([]),
    [checkIns, setCheckIns] = useState([]),
    [error, setError] = useState("");
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    (async () => {
      try {
        const raw =
          (await AsyncStorage.getItem("fitnesshaki-v2")) ||
          (await AsyncStorage.getItem("fitnesshaki-v1"));
        if (raw) {
          const d = JSON.parse(raw);
          if (
            d.profile &&
            Array.isArray(d.profile.days) &&
            d.profile.days.length &&
            d.profile.days.every(
              (n) => Number.isInteger(n) && n >= 0 && n < 7,
            ) &&
            [20, 30, 45, 60].includes(d.profile.minutes)
          ) {
            setProfile({ ...defaults, ...d.profile });
            setHistory(Array.isArray(d.history) ? d.history : []);
            setActive(d.active || null);
            setFoodLog(Array.isArray(d.foodLog) ? d.foodLog : []);
            setCheckIns(Array.isArray(d.checkIns) ? d.checkIns : []);
          }
        }
      } catch {
        setError("Saved data could not be loaded. You can create a new plan.");
      } finally {
        setReady(true);
      }
    })();
  }, []);
  useEffect(() => {
    if (!ready || !profile) return;
    queue.current = queue.current
      .catch(() => {})
      .then(() =>
        AsyncStorage.setItem(
          "fitnesshaki-v2",
          JSON.stringify({ profile, history, active, foodLog, checkIns }),
        ),
      )
      .then(() => setError(""))
      .catch(() =>
        setError(
          "Unable to save on this device. Keep the app open and try again.",
        ),
      );
  }, [ready, profile, history, active, foodLog, checkIns]);
  return (
    <Context.Provider
      value={{
        ready,
        profile,
        setProfile,
        history,
        setHistory,
        active,
        setActive,
        foodLog,
        setFoodLog,
        checkIns,
        setCheckIns,
        error,
      }}
    >
      {children}
    </Context.Provider>
  );
}
