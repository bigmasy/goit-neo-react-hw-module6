import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";
import { useSelector } from "react-redux";

export const selectContacts = (state) => state.contacts.contacts;

export const useContact = () => useSelector(selectContacts);

const contactSlice = createSlice({
  name: "contacts",
  initialState: { contacts: [] },
  reducers: {
    addContact: {
      reducer(state, action) {
        state.contacts.push(action.payload);
      },
      prepare(values) {
        return {
          payload: { name: values.name, number: values.number, id: nanoid() },
        };
      },
    },
    deleteContact(state, action) {
      return {
        contacts: state.contacts.filter(
          (contact) => contact.id !== action.payload
        ),
      };
    },
  },
});

export const { addContact, deleteContact } = contactSlice.actions;

export const contactsReducer = contactSlice.reducer;
