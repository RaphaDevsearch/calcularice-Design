export const createElement = 
(
  tagName,
  {
    className = "",
    id = "",
    attributes = {},
    children = []
  } = {}
) => {
  const el = document.createElement(tagName);
  
  if (className) el.className = className;
  if (id) el.id = id;

  for (const [attr, value] of Object.entries(attributes)) {
    el.setAttribute(attr, value);
  }
  
  children.forEach(child => {
    el.appendChild(child);
  });

  return el;
};

export const buttons = [
  { text: "C", className: "action" },
  { text: "±", className: "action" },
  { text: "%", className: "action" },
  { text: "÷", className: "operator" },

  { text: "7" },
  { text: "8" },
  { text: "9" },
  { text: "×", className: "operator" },

  { text: "4" },
  { text: "5" },
  { text: "6" },
  { text: "−", className: "operator" },

  { text: "1" },
  { text: "2" },
  { text: "3" },
  { text: "+", className: "operator" },

  { text: "0", className: "zero" },
  { text: "." },
  { text: "=", className: "operator" }
];