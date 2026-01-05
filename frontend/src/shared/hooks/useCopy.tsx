import { useState } from "react";
import { toast } from "sonner";

export const useCopy = () => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async (text: string) => {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      toast.success("Текст скопирован");

      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (err) {
      toast.error("Не удалось скопировать текст");
    }
  };

  return { isCopied, handleCopy };
};
