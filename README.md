## Практическая работа № 6

Смарт-контракт Token на Solidity и интерфейс React для чтения баланса и перевода MHT в локальной сети Hardhat

### Установка и тестирование

Из корня проекта

```powershell
npm.cmd ci
npm.cmd --prefix app ci
npx.cmd hardhat compile
npx.cmd hardhat test
```

### Запуск

В первом терминале из корня проекта запустите локальный узел и оставьте терминал открытым

```powershell
npx.cmd hardhat node
```

Во втором терминале из корня проекта разверните контракт

```powershell
npx.cmd hardhat ignition deploy ignition/modules/TokenDeploy.js --network localhost
```

В `app/.env.local` укажите `VITE_TOKEN_ADDRESS=АДРЕС_ИЗ_DEPLOYED_ADDRESSES`, подставив полный адрес контракта

Настройте MetaMask для сети Hardhat. RPC URL `http://127.0.0.1:8545/`, Chain ID `31337`, символ `HETH`. Для проверки используйте тестовые аккаунты локального узла

Запустите фронтенд

```powershell
npm.cmd --prefix app run dev -- --host 127.0.0.1
```

Откройте адрес из строки `Local`. Нажмите `Update Balance`, затем проверьте перевод `50 MHT` между двумя тестовыми аккаунтами