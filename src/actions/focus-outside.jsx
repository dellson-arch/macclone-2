import { useEffect } from "react";

/**
 * Detects when focus moves outside the given element.
 * @param {React.RefObject} ref - Ref to the DOM element.
 * @param {Function} callback - Function to call when focus moves outside.
 */
const useFocusOutside = (ref, callback) => {
  useEffect(() => {
    const handleFocus = (e) => {
      const target = e.target;
      if (ref.current && !ref.current.contains(target)) {
        callback();
      }
    };

    document.addEventListener("focus", handleFocus, true);

    return () => {
      document.removeEventListener("focus", handleFocus, true);
    };
  }, [ref, callback]);
};

export default useFocusOutside;
