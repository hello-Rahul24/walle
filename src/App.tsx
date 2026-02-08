import { generateMnemonic } from 'bip39'
import './App.css'
import { useState } from 'react';
import SolanaWallet from './component/solanaWallet';
import EthWallet from './component/ethWallet';

function App() {
  const [mnemonic, setMnemonic] = useState("");

  return (
    <>
      <button onClick={() => {
        const m = generateMnemonic();
        console.log(m);
        setMnemonic(m);
      }}>
        Create mnemonic
      </button>

      <textarea
        value={mnemonic}
        readOnly
        rows={3}
        cols={60}
      />
      <SolanaWallet mnemonic={mnemonic}/>
      <EthWallet mnemonic={mnemonic}/>
    </>
  );
}

export default App;
