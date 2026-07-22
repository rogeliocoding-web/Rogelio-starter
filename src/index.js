import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import axios from 'axios';


axios.get('https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections')
  .then(response => {
    console.log(response.data); // the data you fetched
  })
  .catch(error => {
    console.log(error); // if something goes wrong
  });
const fetchData = async () => {
  try {
    const response = await axios.get('https://us-central1-nft-cloud-functions.cloudfunctions.net/hotCollections');
    const data = response.data;

    // access a specific data point
    console.log(data.id);    // a specific field
    console.log(data.title);     // another specific field
    console.log(data[0].id); // first item in an array
  } catch (error) {
    console.log(error);
  }
};
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
