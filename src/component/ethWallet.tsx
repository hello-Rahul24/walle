import { mnemonicToSeed } from "bip39"
import { Wallet } from "ethers";
import { HDNodeWallet } from "ethers";
import { useState } from "react";

export default function EthWallet ({mnemonic}:{ mnemonic: string}){
    const [currentIndex, setCurrentIndex] = useState(0);
    const [wallets , setWallets] = useState<string[]>([]);
    return <>
    <button onClick={async()=>{
        const seed =await mnemonicToSeed(mnemonic);
        const path = `m/44'/60'/${currentIndex}'/0'`;
        const hdNode = HDNodeWallet.fromSeed(seed);
        const child = hdNode.derivePath(path);
        const secret = child.privateKey;
        const wallet =new Wallet(secret);
        setCurrentIndex(i => i+1);
        setWallets((keys)=>[...keys, wallet.address])

    }}>Ethereum</button>

    <div>
        {wallets.map((address, index) => (
          <div key={index}>{address}</div>
        ))}
    </div>
    </>
}