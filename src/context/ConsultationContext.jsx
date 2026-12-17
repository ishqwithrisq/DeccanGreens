import React, { createContext, useContext, useState } from "react";
import ConsultationModal from "../components/ConsultationModal";

const ConsultationContext = createContext({
  openConsultation: () => {},
});

export function ConsultationProvider({ children }) {
  const [modalState, setModalState] = useState({
    isOpen: false,
    defaultType: "Other",
    tileTitle: "",
  });

  const openConsultation = ({ defaultType = "Other", tileTitle = "" } = {}) => {
    setModalState({ isOpen: true, defaultType, tileTitle });
  };

  const closeConsultation = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <ConsultationContext.Provider value={{ openConsultation }}>
      {children}
      <ConsultationModal
        isOpen={modalState.isOpen}
        onClose={closeConsultation}
        defaultType={modalState.defaultType}
        tileTitle={modalState.tileTitle}
      />
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  return useContext(ConsultationContext);
}
