const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Token contract", function () {
  it("Assigns the full supply to the owner", async function () {
    const [owner] = await ethers.getSigners();
    const token = await ethers.deployContract("Token");

    expect(await token.balanceOf(owner.address)).to.equal(1000000n);
    expect(await token.balanceOf(owner.address)).to.equal(await token.totalSupply());
  });

  it("Transfers tokens between accounts", async function () {
    const [owner, first, second] = await ethers.getSigners();
    const token = await ethers.deployContract("Token");

    await (await token.transfer(first.address, 50)).wait();
    expect(await token.balanceOf(owner.address)).to.equal(999950n);
    expect(await token.balanceOf(first.address)).to.equal(50n);

    await (await token.connect(first).transfer(second.address, 50)).wait();
    expect(await token.balanceOf(first.address)).to.equal(0n);
    expect(await token.balanceOf(second.address)).to.equal(50n);
  });
});