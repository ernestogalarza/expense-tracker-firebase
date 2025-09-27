import { Dispatch, SetStateAction, useState } from "react"; 
import { Expense } from "../interfaces/expense";
export const categories = [
  "Grocery",
  "Subscription",
  "Rent",
  "Travel",
  "Amazon",
  "Service",
  "Alcohol",
  "Home Decor",
];

interface Props {
  formData: Expense;
  setFormData: React.Dispatch<React.SetStateAction<Expense>>;
}


export const CategoryInput = ({ formData, setFormData }: Props) => {
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const addCategory = (value: string) => {
    if (value && !formData.category.includes(value)) {
      setFormData({ ...formData, category: [...formData.category, value] });
    }
    setInput("");
    setShowSuggestions(false);
  };

  const removeCategory = (cat: string) => {
    setFormData({
      ...formData,
      category: formData.category.filter((c) => c !== cat),
    });
  };

  const filteredSuggestions = categories.filter(
    (cat) =>
      cat.toLowerCase().includes(input.toLowerCase()) &&
      !formData.category.includes(cat)
  );

  return (
    <div>
      {/* Categorías seleccionadas */}
      <div className="flex flex-wrap gap-2 mb-2">
        {formData.category.map((cat) => (
          <span
            key={cat}
            className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600"
          >
            {cat}
            <button
              type="button"
              onClick={() => removeCategory(cat)}
              className="ml-1 text-blue-600 hover:text-blue-800"
            >
              ×
            </button>
          </span>
        ))}
      </div>

      {/* Input + sugerencias */}
      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setShowSuggestions(true);
          }}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // para permitir click en opción
          placeholder="Add category"
          className="w-full border rounded px-3 py-2"
        />

        {/* Dropdown de sugerencias */}
        {showSuggestions && input && (
          <ul className="absolute left-0 right-0 mt-1 bg-white border rounded shadow-md max-h-40 overflow-y-auto z-10">
            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((cat) => (
                <li
                  key={cat}
                  onClick={() => addCategory(cat)}
                  className="px-3 py-2 cursor-pointer hover:bg-blue-50"
                >
                  {cat}
                </li>
              ))
            ) : (
              <li
                className="px-3 py-2 cursor-pointer hover:bg-green-50 text-green-600"
                onClick={() => addCategory(input)}
              >
                ➕ Add “{input}”
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
};