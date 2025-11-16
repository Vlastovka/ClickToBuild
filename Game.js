const BlockDrop = document.getElementById("BlockDrop");
const LoadedText = document.getElementById("LoadedText");
const MaximumText = document.getElementById("MaximumText");
const selltruck = document.getElementById("selltruck");
const CashShowText = document.getElementById("CashShowText");
const DPCPriceText = document.getElementById("DPCPriceText");
const DPCCurrentlevel = document.getElementById("DPCCurrentlevel")
const MaxAmmountOfMoney = 100000;
let cash = null;
let BlockFalling = false;
let GoldBoost = false;
let TruckDriving = false;
let BlockPerClickLevel = 1;
let TruckCapacityLevel = 10;
let LoadedTextValue = 0;

function cashAdd() {
    if (MaxAmmountOfMoney <= cash) {
        console.log("Reached maximum ammount of money")
    }
    else {
    let Blockrotation = 0;
    let topDistance = 8.5;
    let finalDistance = 16.5;
    let StarttruckDrivingDistance = 5;
    let FinaltruckDrivingDistance = -15;
    if (BlockFalling == true || TruckDriving == true) {
        console.log("Block Already falling or Truck is driving")
        }
    else  if (LoadedTextValue >= TruckCapacityLevel) {
            truckDrivingInterval = setInterval(() => {
                if ( FinaltruckDrivingDistance == StarttruckDrivingDistance) {
                    console.log("Truck succesful driven")
                    TruckDriving = false
                    LoadedTextValue = LoadedTextValue*0;
                    selltruck.style.left = 5 + "rem";
                    LoadedText.style.left = 0 + "rem"
                    MaximumText.style.left = 1.8 + "rem";
                    if (GoldBoost == true) {
                        cash += TruckCapacityLevel*10;
                        console.log("Cash * goldBoost = " + cash);
                        GoldBoost = false;
                        GoldBoostRNG = null;
                        BackToNormalTruck();
                    }
                    else {
                        cash += TruckCapacityLevel*5;
                        console.log("Cash = " + cash)

                    }
                    setInterval(() => {
                        CashShowText.textContent = cash + "$";
                    }, 50)
                    LoadedText.textContent = LoadedTextValue;
                    clearInterval(truckDrivingInterval);
                }
                else {
                    TruckDriving = true;
                    StarttruckDrivingDistance--;
                    selltruck.style.left = StarttruckDrivingDistance + "rem";
                    LoadedText.style.left = StarttruckDrivingDistance - 5 + "rem";
                    MaximumText.style.left = StarttruckDrivingDistance - 3 + "rem"
                }
            }, 50)
        }
        else {
            GoldTruckRNG()
            dropInterval = setInterval(() => {
            if (topDistance == finalDistance) {
                console.log("Block Dropped + " + BlockPerClickLevel);
                BlockFalling = false;
                if (BlocksperClick >= 2) {
                    LoadedTextValue += BlocksperClick -1;
                }
                else {
                    LoadedTextValue += BlocksperClick;
                }
                LoadedText.textContent = LoadedTextValue;
                BlockDrop.style.visibility = "hidden"
                clearInterval(dropInterval);
        }
            else {
                BlockFalling = true;
                BlockDrop.style.visibility = "visible";
                topDistance++;
                Blockrotation += 30;
                BlockDrop.style.rotate = Blockrotation + "deg"
                BlockDrop.style.top = topDistance + "rem";
        }
    }, 50);
        }
    }
    }

function GoldTruckRNG() {
    let GoldBoostRNG = null;
    let GoldBoostChance = 49;
    GoldBoostRNG = Math.floor(Math.random() * 50)
    console.log(GoldBoostRNG)
    if (GoldBoostRNG >= GoldBoostChance) {
        GoldBoost = true;
        BlockDrop.style.background = "gold";
        selltruck.src = "assets/GoldSellTruck.png";
    } 
}

function BackToNormalTruck() {
    BlockDrop.style.background = "rgb(96, 112, 88)";
    selltruck.src = "assets/selltruck.png"
}

let DPCUpgradeContainerVisibility = false;
const DPCUpgradeContainer = document.getElementById("DPCUpgradeContainer")

function DPCupgradeMenuOpen() {
    if (DPCUpgradeContainerVisibility == false) {
        DPCUpgradeContainerVisibility = true;
        DPCUpgradeContainer.style.visibility = "visible"
    }
    else {
        DPCUpgradeContainerVisibility = false;       
        DPCUpgradeContainer.style.visibility = "hidden"
    }
}

let DPCUpgradeCost = 250;
let BlocksperClick = 1;

function UpgradeDPC() {
    if ( BlockPerClickLevel == 10) {
        document.getElementById("DPCNextLevel").style.visibility = "hidden";
        DPCCurrentlevel.textContent = "Max";
        DPCPriceText.style.visibility = "hidden";
        document.getElementById("UpgradeDPCbutton").style.visibility = "hidden";
        document.getElementById("DPCPriceCostHolder").style.visibility = "hidden";
    }
    else if (cash >= DPCUpgradeCost) {
            cash -= DPCUpgradeCost;
            BlockPerClickLevel += 1;
            BlocksperClick += 5;
            setTimeout(() => {
                DPCUpgradeCost = DPCUpgradeCost*2;
                DPCCurrentlevel.textContent = BlockPerClickLevel;
                DPCPriceText.textContent = DPCUpgradeCost + "$";            
        }, 10)
    }
}

let upgradeTruckLevel = 1;
let TruckUpgradeCost = 500;

function upgradeTruck() {
    if (upgradeTruckLevel == 34) {
        LoadedText.style.left = -0.5 + "rem";
        document.getElementById("TruckNextLevel").style.visibility = "hidden";
        document.getElementById("TruckCurrentlevel").textContent = "Max";
        document.getElementById("TruckPriceCostHolder").style.visibility = "hidden";
        document.getElementById("TruckPriceText").style.visibility = "hidden";
        document.getElementById("UpgradeTruckbutton").style.visibility = "hidden";
    }
    else if (cash >= TruckUpgradeCost) {
        cash -= TruckUpgradeCost;
        upgradeTruckLevel += 1;
        TruckCapacityLevel += 30;
        MaximumText.textContent = "/" + TruckCapacityLevel;
        document.getElementById("TruckCurrentlevel").textContent = upgradeTruckLevel;
        setTimeout(() => {
            TruckUpgradeCost = TruckUpgradeCost+2000;
            document.getElementById("TruckPriceText").textContent = TruckUpgradeCost + "$";
        }, 50);
    }
}

/* Building one */
const BuildingOne = document.getElementById("BuildingOne");
const TextBuildingOne = document.getElementById("BuyTextOne");

let FirstBuildingBuyed = false;
let FirstBuildingCost = 10;
let FirstBuildingLevelMultiplier = 1;
let FirstUpgradeBuyed = false;
let FristSecondUpgradeBuyed = false;
let FirstThirdUpgradeBuyed = false;
let First4UpgradeBuyed = false;

function BuyOrUpgradeBuilding() {
    if (FirstBuildingBuyed == false && cash >= FirstBuildingCost) {
        FirstBuildingBuyed = true;
        BuildingOne.style.background = "brown";
        TextBuildingOne.textContent = "Upgrade for 20$"
        cash -= FirstBuildingCost;
        setInterval(() => {
            setTimeout(() => {
                cash += FirstBuildingLevelMultiplier;
            }, 1000);
        }, 1000);
    }
    else if ( FirstBuildingBuyed == true ) {
        if (FirstUpgradeBuyed == false && cash >= 20) {
            FirstUpgradeBuyed = true;
            BuildingOne.style.background = "gold";
            TextBuildingOne.textContent = "Upgrade for 50$"
            FirstBuildingLevelMultiplier += 1;
             }
                    else if (FirstUpgradeBuyed == true && FristSecondUpgradeBuyed == false && cash >= 50) {
                        FristSecondUpgradeBuyed = true;
                        BuildingOne.style.background = "cyan";
                        TextBuildingOne.textContent = "Upgrade for 100$"
                        FirstBuildingLevelMultiplier += 1;
                         }
                         else if (FristSecondUpgradeBuyed == true && FirstThirdUpgradeBuyed == false && cash >= 100) {
                            FirstThirdUpgradeBuyed = true;
                            BuildingOne.style.background = "green";
                            TextBuildingOne.textContent = "Upgrade for 150$"
                            FirstBuildingLevelMultiplier += 1;

                            }
                               else if (FirstThirdUpgradeBuyed == true && First4UpgradeBuyed == false && cash >= 150) {
                                    First4UpgradeBuyed = true
                                    BuildingOne.style.background = "red";
                                    TextBuildingOne.textContent = "Max"
                                    FirstBuildingLevelMultiplier += 1;
                                 }
        else {
            console.log("You don't have enough money")
        }
    }
    else {
        console.log("You don't have enough money.")
    }
}

/* Building one */
const BuildingTwo = document.getElementById("BuildingTwo");
const TextBuildingTwo = document.getElementById("BuyTextTwo");

let SecondBuildingBuyed = false;
let SecondBuildingCost = 100;
let SecondBuildingLevelMultiplier = 2;
let SecondUpgradeBuyed = false;
let SecondSecondUpgradeBuyed = false;
let SecondThirdUpgradeBuyed = false;
let Second4UpgradeBuyed = false;

function BuyOrUpgradeBuildingTwo() {
    if (SecondBuildingBuyed == false && cash >= SecondBuildingCost) {
        SecondBuildingBuyed = true;
        BuildingTwo.style.background = "brown";
        TextBuildingTwo.textContent = "Upgrade for 200$"
        cash -= SecondBuildingCost;
        setInterval(() => {
            setTimeout(() => {
                cash += SecondBuildingLevelMultiplier;
            }, 1000);
        }, 1000);
    }
    else if ( SecondBuildingBuyed == true ) {
        if (SecondUpgradeBuyed == false && cash >= 200) {
            SecondUpgradeBuyed = true;
            BuildingTwo.style.background = "gold";
            TextBuildingTwo.textContent = "Upgrade for 500$"
            SecondBuildingLevelMultiplier += 2;
             }
                    else if (SecondUpgradeBuyed == true && SecondSecondUpgradeBuyed == false && cash >= 500) {
                        SecondSecondUpgradeBuyed = true;
                        BuildingTwo.style.background = "cyan";
                        TextBuildingTwo.textContent = "Upgrade for 1000$"
                        SecondBuildingLevelMultiplier += 2;
                         }
                         else if (SecondSecondUpgradeBuyed == true && SecondThirdUpgradeBuyed == false && cash >= 1500) {
                            SecondThirdUpgradeBuyed = true;
                            BuildingTwo.style.background = "green";
                            TextBuildingTwo.textContent = "Upgrade for 1500$"
                            SecondBuildingLevelMultiplier += 2;

                            }
                               else if (SecondThirdUpgradeBuyed == true && Second4UpgradeBuyed == false && cash >= 150) {
                                    Second4UpgradeBuyed = true
                                    BuildingTwo.style.background = "red";
                                    TextBuildingTwo.textContent = "Max"
                                    SecondBuildingLevelMultiplier += 2;
                                 }
        else {
            console.log("You don't have enough money")
        }
    }
    else {
        console.log("You don't have enough money.")
    }
}

/* Third building */
const Building3 = document.getElementById("Building3");
const TextBuilding3 = document.getElementById("BuyText3");

let T3BuildingBuyed = false;
let T3BuildingCost = 500;
let T3BuildingLevelMultiplier = 3;
let T3UpgradeBuyed = false;
let T3T3UpgradeBuyed = false;
let T3ThirdUpgradeBuyed = false;
let T34UpgradeBuyed = false;

function BuyOrUpgradeBuilding3() {
    if (T3BuildingBuyed == false && cash >= T3BuildingCost) {
        T3BuildingBuyed = true;
        Building3.style.background = "brown";
        TextBuilding3.textContent = "Upgrade for 2000$"
        cash -= T3BuildingCost;
        setInterval(() => {
            setTimeout(() => {
                cash += T3BuildingLevelMultiplier;
            }, 1000);
        }, 1000);
    }
    else if ( T3BuildingBuyed == true ) {
        if (T3UpgradeBuyed == false && cash >= 2000) {
            T3UpgradeBuyed = true;
            Building3.style.background = "gold";
            TextBuilding3.textContent = "Upgrade for 4000$"
            T3BuildingLevelMultiplier += 3;
             }
                    else if (T3UpgradeBuyed == true && T3T3UpgradeBuyed == false && cash >= 4000) {
                        T3T3UpgradeBuyed = true;
                        Building3.style.background = "cyan";
                        TextBuilding3.textContent = "Upgrade for 8000$"
                        T3BuildingLevelMultiplier += 3;
                         }
                         else if (T3T3UpgradeBuyed == true && T3ThirdUpgradeBuyed == false && cash >= 8000) {
                            T3ThirdUpgradeBuyed = true;
                            Building3.style.background = "green";
                            TextBuilding3.textContent = "Upgrade for 10000$"
                            T3BuildingLevelMultiplier += 3;

                            }
                               else if (T3ThirdUpgradeBuyed == true && T34UpgradeBuyed == false && cash >= 10000) {
                                    T34UpgradeBuyed = true
                                    Building3.style.background = "red";
                                    TextBuilding3.textContent = "Max"
                                    T3BuildingLevelMultiplier += 3;
                                 }
        else {
            console.log("You don't have enough money")
        }
    }
    else {
        console.log("You don't have enough money.")
    }
}

/* Fourth building */
const Building4 = document.getElementById("Building4");
const TextBuilding4 = document.getElementById("BuyText4");

let T4BuildingBuyed = false;
let T4BuildingCost = 1000;
let T4BuildingLevelMultiplier = 4;
let T4UpgradeBuyed = false;
let T4T4UpgradeBuyed = false;
let T4ThirdUpgradeBuyed = false;
let T44UpgradeBuyed = false;

function BuyOrUpgradeBuilding4() {
    if (T4BuildingBuyed == false && cash >= T4BuildingCost) {
        T4BuildingBuyed = true;
        Building4.style.background = "brown";
        TextBuilding4.textContent = "Upgrade for 5000$"
        cash -= T4BuildingCost;
        setInterval(() => {
            setTimeout(() => {
                cash += T4BuildingLevelMultiplier;
            }, 1000);
        }, 1000);
    }
    else if ( T4BuildingBuyed == true ) {
        if (T4UpgradeBuyed == false && cash >= 5000) {
            T4UpgradeBuyed = true;
            Building4.style.background = "gold";
            TextBuilding4.textContent = "Upgrade for 10000$"
            T4BuildingLevelMultiplier += 4;
             }
                    else if (T4UpgradeBuyed == true && T4T4UpgradeBuyed == false && cash >= 10000) {
                        T4T4UpgradeBuyed = true;
                        Building4.style.background = "cyan";
                        TextBuilding4.textContent = "Upgrade for 15000$"
                        T4BuildingLevelMultiplier += 4;
                         }
                         else if (T4T4UpgradeBuyed == true && T4ThirdUpgradeBuyed == false && cash >= 15000) {
                            T4ThirdUpgradeBuyed = true;
                            Building4.style.background = "green";
                            TextBuilding4.textContent = "Upgrade for 20000$"
                            T4BuildingLevelMultiplier += 4;

                            }
                               else if (T4ThirdUpgradeBuyed == true && T44UpgradeBuyed == false && cash >= 20000) {
                                    T44UpgradeBuyed = true
                                    Building4.style.background = "red";
                                    TextBuilding4.textContent = "Max"
                                    T4BuildingLevelMultiplier += 4;
                                 }
        else {
            console.log("You don't have enough money")
        }
    }
    else {
        console.log("You don't have enough money.")
    }
}

/* 5th Building */
const Building5 = document.getElementById("Building5");
const TextBuilding5 = document.getElementById("BuyText5");

let T5BuildingBuyed = false;
let T5BuildingCost = 2000;
let T5BuildingLevelMultiplier = 5;
let T5UpgradeBuyed = false;
let T5T5UpgradeBuyed = false;
let T5ThirdUpgradeBuyed = false;
let T54UpgradeBuyed = false;

function BuyOrUpgradeBuilding5() {
    if (T5BuildingBuyed == false && cash >= T5BuildingCost) {
        T5BuildingBuyed = true;
        Building5.style.background = "brown";
        TextBuilding5.textContent = "Upgrade for 5000$"
        cash -= T5BuildingCost;
        setInterval(() => {
            setTimeout(() => {
                cash += T5BuildingLevelMultiplier;
            }, 1000);
        }, 1000);
    }
    else if ( T5BuildingBuyed == true ) {
        if (T5UpgradeBuyed == false && cash >= 5000) {
            T5UpgradeBuyed = true;
            Building5.style.background = "gold";
            TextBuilding5.textContent = "Upgrade for 10000$"
            T5BuildingLevelMultiplier += 5;
             }
                    else if (T5UpgradeBuyed == true && T5T5UpgradeBuyed == false && cash >= 10000) {
                        T5T5UpgradeBuyed = true;
                        Building5.style.background = "cyan";
                        TextBuilding5.textContent = "Upgrade for 2000$"
                        T5BuildingLevelMultiplier += 5;
                         }
                         else if (T5T5UpgradeBuyed == true && T5ThirdUpgradeBuyed == false && cash >= 20000) {
                            T5ThirdUpgradeBuyed = true;
                            Building5.style.background = "green";
                            TextBuilding5.textContent = "Upgrade for 50000$"
                            T5BuildingLevelMultiplier += 5;

                            }
                               else if (T5ThirdUpgradeBuyed == true && T54UpgradeBuyed == false && cash >= 50000) {
                                    T54UpgradeBuyed = true
                                    Building5.style.background = "red";
                                    TextBuilding5.textContent = "Max"
                                    T5BuildingLevelMultiplier += 5;
                                 }
        else {
            console.log("You don't have enough money")
        }
    }
    else {
        console.log("You don't have enough money.")
    }
}