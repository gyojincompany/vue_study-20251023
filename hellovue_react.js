const [message, setMessage] = useState("Hello Vue.js");

const handleInputChange = () => {
  setMessage(e.target.value);
};

return (
  <div>
    <h1>{message}</h1>
    <input value={message} onChange={handleInputChange} />
  </div>
);
