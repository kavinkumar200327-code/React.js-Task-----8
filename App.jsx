


import React from 'react'
import { FormProvider } from "./FormContext";
import FormComponent from "./FormComponent";
import "./App.css";

export default function App() {
  return (
    <div>
      <FormProvider>
        <FormComponent />
      </FormProvider>
    </div>
    );
  }
