const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("TokenDeploy", (m) => {
  const token = m.contract("Token", [], { from: m.getAccount(0) });
  return { token };
});