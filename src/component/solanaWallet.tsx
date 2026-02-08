import { mnemonicToSeed } from "bip39";
import { derivePath } from "ed25519-hd-key";
import { useState } from "react";
import nacl from "tweetnacl";
import { Keypair, PublicKey } from "@solana/web3.js";

export default function SolanaWallet({ mnemonic }: { mnemonic: string }) {
  const [publicKeys, setPublicKeys] = useState<PublicKey[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <>
      <button
        onClick={async () => {
          const seed = await mnemonicToSeed(mnemonic);
          const path = `m/44'/501'/${currentIndex}'/0'`;
          const derivedSeed = derivePath(path, seed.toString("hex")).key;
          const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
          const keypair = Keypair.fromSecretKey(secret);
          setCurrentIndex(i => i+1);
          setPublicKeys((keys)=> [...keys, keypair.publicKey]);
        }}
      >
        Solana
      </button>

      <div>
        {publicKeys.map((p, i) => (
          <div key={i}>{p.toBase58()}</div>
        ))}
      </div>
    </>
  );
}
