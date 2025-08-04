import React, { useState } from "react";
import Mainlayout from "../../components/Layouts/Mainlayout";
import "react-quill/dist/quill.snow.css";
import Select from "react-select";
import ReactQuill from "react-quill";

function UpdateQuestion() {
  const [question, setQuestion] = useState(
    "Identify the correct use of conjunctions: ______ he was late, he still managed to catch the train."
  );
  const [options, setOptions] = useState({
    A: "Because",
    B: "Although",
    C: "But",
    D: "Since",
  });
  const [correctOption, setCorrectOption] = useState({
    value: "B",
    label: "Option B",
  });
  const [solution, setSolution] = useState("");

  const optionList = [
    { value: "A", label: "Option A" },
    { value: "B", label: "Option B" },
    { value: "C", label: "Option C" },
    { value: "D", label: "Option D" },
  ];

  const handleOptionChange = (key, value) => {
    setOptions((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      question,
      options,
      correctOption: correctOption.value,
      solution,
    };
    console.log("Form Submitted:", payload);
    // Call API here in future
  };

  return (
    <Mainlayout>
      {/* Stepper UI */}
      <div className="mb-6">
        <ol className="flex items-center w-full">
          <li className="flex w-full items-center text-blue-600 after:content-[''] after:w-full after:h-1 after:border-b after:border-blue-100 after:border-4 after:inline-block">
            <span className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-full lg:h-12 lg:w-12">
              ✔
            </span>
          </li>
          <li className="flex w-full items-center after:content-[''] after:w-full after:h-1 after:border-b after:border-gray-100 after:border-4 after:inline-block">
            <span className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full lg:h-12 lg:w-12">
              02
            </span>
          </li>
          <li className="flex items-center w-full">
            <span className="flex items-center justify-center w-10 h-10 bg-gray-100 rounded-full lg:h-12 lg:w-12">
              03
            </span>
          </li>
        </ol>
      </div>

      {/* Question Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Question */}
        <div>
          <label className="font-semibold">
            Question<span className="text-red-500">*</span>
          </label>
          <ReactQuill theme="snow" value={question} onChange={setQuestion} />
        </div>

        {/* Options A–D */}
        {["A", "B", "C", "D"].map((opt) => (
          <div key={opt}>
            <label className="font-semibold">
              Option {opt}
              <span className="text-red-500">*</span>
            </label>
            <ReactQuill
              theme="snow"
              value={options[opt]}
              onChange={(value) => handleOptionChange(opt, value)}
            />
          </div>
        ))}

        {/* Correct Option */}
        <div>
          <label className="font-semibold">
            Correct Option<span className="text-red-500">*</span>
          </label>
          <Select
            value={correctOption}
            onChange={setCorrectOption}
            options={optionList}
          />
        </div>

        {/* Solution */}
        <div>
          <label className="font-semibold">Solution</label>
          <ReactQuill theme="snow" value={solution} onChange={setSolution} />
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
          >
            Back
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Submit →
          </button>
        </div>
      </form>
    </Mainlayout>
  );
}

export default UpdateQuestion;
