import React from 'react'

const FAQList = ({ toggleDarkMode, darkMode }) => {
  const faqs = [
    {
      question: "What is React?",
      answer: "React is a JavaScript library for building user interfaces."
    },
    {
      question: "What is Vite?",
      answer: "Vite is a build tool that aims to provide a faster and leaner development experience for modern web projects."
    },
    {
      question: "What is Tailwind CSS?",
      answer: "Tailwind CSS is a utility-first CSS framework for creating custom designs without having to leave your HTML."
    },
    {
      question: "How do I toggle dark mode?",
      answer: "You can toggle dark mode using the button provided in the application."
    }
  ]

  return (
    <div className="faq-list">
      <button 
        onClick={toggleDarkMode} 
        className="mb-4 p-2 bg-blue-500 text-white rounded"
      >
        Toggle Dark Mode
      </button>
      <ul className="space-y-4">
        {faqs.map((faq, index) => (
          <li key={index} className="p-4 border rounded shadow">
            <h2 className="font-bold">{faq.question}</h2>
            <p className="text-gray-700 dark:text-gray-300">{faq.answer}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default FAQList