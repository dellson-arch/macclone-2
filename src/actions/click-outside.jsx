import { useEffect } from "react";

/**
 * Use this hook to detect clicks outside a given element.
 * @param {React.RefObject} ref - The ref to your element.
 * @param {Function} callback - The function to call on outside click.
 */
const useClickOutside = (ref, callback) => {
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        callback();
      }
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, [ref, callback]);
};

export default useClickOutside;
