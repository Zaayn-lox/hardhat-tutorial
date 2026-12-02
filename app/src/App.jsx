import { useState } from 'react'
import { ethers } from 'ethers'
import './App.css'

const address = import.meta.env.VITE_TOKEN_ADDRESS

const abi = [
  'function balanceOf(address account) view returns (uint256)',
  'function transfer(address to, uint256 amount)',
]

export default function App() {
  const [account, setAccount] = useState('')
  const [balance, setBalance] = useState('')
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function run(transfer = false) {
    setBusy(true)
    setMessage('')

    try {
      if (!window.ethereum) {
        throw new Error('Открой сайт в браузере с MetaMask')
      }
      if (!ethers.utils.isAddress(address)) {
        throw new Error('Укажи адрес контракта в app/.env.local и перезапусти Vite')
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum)
      if ((await provider.getNetwork()).chainId !== 31337) {
        throw new Error('Выбери сеть Hardhat в MetaMask')
      }

      const [active] = await provider.send('eth_requestAccounts', [])
      if (!active) throw new Error('Выбери аккаунт в MetaMask')
      if (await provider.getCode(address) === '0x') {
        throw new Error('Контракт по этому адресу отсутствует. Проверь вывод Ignition')
      }

      const token = new ethers.Contract(address, abi, provider.getSigner(active))

      if (transfer) {
        const to = recipient.trim()
        const value = amount.trim()

        if (!ethers.utils.isAddress(to)) throw new Error('Проверь адрес получателя')
        if (!/^[1-9][0-9]*$/.test(value)) throw new Error('Введи целое число больше нуля')

        const tx = await token.transfer(to, value)
        await tx.wait()
        setMessage('Перевод подтверждён')
      }

      setAccount(active)
      setBalance((await token.balanceOf(active)).toString())
    } catch (error) {
      setMessage(error.reason || error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main>
      <h1>Token vending machine</h1>
      <p>Аккаунт {account || 'не подключён'}</p>
      <p>Баланс {balance === '' ? 'ещё не прочитан' : balance + ' MHT'}</p>
      <button disabled={busy} onClick={() => run()}>Update Balance</button>

      <form onSubmit={event => { event.preventDefault(); run(true) }}>
        <label>Send to
          <input value={recipient} onChange={event => setRecipient(event.target.value)} />
        </label>
        <label>Amount
          <input inputMode="numeric" value={amount} onChange={event => setAmount(event.target.value)} />
        </label>
        <button disabled={busy}>Transfer</button>
      </form>

      <p role="status">{message}</p>
    </main>
  )
}
