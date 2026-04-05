import { useState, useEffect } from 'react';
import { Language } from './translations';

export interface Person {
  id: string;
  name: string;
  fatherName?: string;
  sakanPakistan?: string;
  sakanIraq?: string;
  sixMonth: number;
  twelveMonth: number;
  date?: string;
  mobileNumber?: string;
  createdAt: string;
}

export interface Expenditure {
  id: string;
  amount: number;
  description: string;
  date: string;
  createdAt: string;
}

export interface AppState {
  people: Person[];
  expenditures: Expenditure[];
  language: Language;
}

const initialState: AppState = {
  people: [],
  expenditures: [],
  language: 'en',
};

export function useStore() {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem('kathaa-state-v3');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...initialState, ...parsed };
      } catch (e) {
        console.error('Failed to parse local storage', e);
      }
    }
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem('kathaa-state-v3', JSON.stringify(state));
    document.documentElement.dir = state.language === 'ar' || state.language === 'fa' ? 'rtl' : 'ltr';
  }, [state]);

  const addPerson = (person: Omit<Person, 'id' | 'createdAt'>) => {
    const newPerson: Person = {
      ...person,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setState((s) => ({ ...s, people: [...s.people, newPerson] }));
    return newPerson;
  };

  const deletePerson = (id: string) => {
    setState((s) => ({
      ...s,
      people: s.people.filter((p) => p.id !== id),
    }));
  };

  const addExpenditure = (expenditure: Omit<Expenditure, 'id' | 'createdAt'>) => {
    const newExpenditure: Expenditure = {
      ...expenditure,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setState((s) => ({ ...s, expenditures: [...(s.expenditures || []), newExpenditure] }));
    return newExpenditure;
  };

  const deleteExpenditure = (id: string) => {
    setState((s) => ({
      ...s,
      expenditures: (s.expenditures || []).filter((e) => e.id !== id),
    }));
  };

  const setLanguage = (lang: Language) => {
    setState((s) => ({ ...s, language: lang }));
  };

  return {
    state,
    addPerson,
    deletePerson,
    addExpenditure,
    deleteExpenditure,
    setLanguage,
  };
}
