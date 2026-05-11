import React from 'react'

const PasswordGenerator = () => {

     const [length, setLength] = React.useState(12);
     const [includeNumbers, setIncludeNumbers] = React.useState(false);
     const [includeCharacters, setIncludeCharacters] = React.useState(false);
     const [password, setPassword] = React.useState('');

     const passwordRef = React.useRef(password);

     const  generatePassword = React.useCallback(() => {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        const numbers = '0123456789';
        let validChars = characters;
        if (includeNumbers) {
            validChars += numbers;
        }
        if (includeCharacters) {

        }
        let generatedPassword = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * validChars.length);
            generatedPassword += validChars[randomIndex];
        }
        setPassword(generatedPassword);
     }, [length, includeNumbers, includeCharacters]);

     React.useEffect(() => {
        generatePassword();
     }, [length, includeNumbers, includeCharacters]);

      const copyPassword = () => {

        passwordRef.current.select();
        window.navigator.clipboard.writeText(passwordRef.current.value);
      }

  return (
    <div className = "bg-gray-800 flex flex-col mb-6 text-white gap-8 p-7 w-2xl rounded-3xl"  >
      <h1 className = "text-3xl font-bold text-center" >
        Password Generator
      </h1>
      <div className = "flex flex-row" >
        <input type="text" className = "bg-gray-700 text-white px-3 py-2 rounded-md w-full" placeholder='Enter password length' value={password} readOnly ref={passwordRef} />
        <button className = "bg-green-500 text-white px-3 py-2 rounded-lg cursor-pointer hover:bg-green-600 "  onClick={copyPassword} >
            Copy
        </button>
      </div>

      <div className = "flex flex-row items-center gap-3" >
        <input type="range" min="1" max="100" onChange={(e) => setLength(parseInt(e.target.value))} />
        <span>Length: {length}</span>
        <input type="checkbox" id="Numbers" name="Numbers" checked={includeNumbers} onChange={(e) => setIncludeNumbers(e.target.checked)} />
        <label htmlFor="Numbers">Numbers</label>
        <input type="checkbox" id="Characters" name="Characters" checked={includeCharacters} onChange={(e) => setIncludeCharacters(e.target.checked)} />
        <label htmlFor="Characters">Characters</label>
      </div>
      
    </div>
  )
}

export default PasswordGenerator
