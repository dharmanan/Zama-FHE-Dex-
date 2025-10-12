import { DeployFunction } from "hardhat-deploy/types";
const func: DeployFunction = async ({ deployments, getNamedAccounts }) => {
  const { deploy } = deployments;
  const { deployer } = await getNamedAccounts();
  await deploy("ConfidentialOrderBook", { from: deployer, args: [], log: true });
};
export default func;
