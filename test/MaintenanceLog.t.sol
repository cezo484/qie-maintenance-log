// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {MaintenanceLog} from "../contracts/MaintenanceLog.sol";

/// @notice Plain Foundry-style tests without external test libraries.
/// Each test function reverts if a check fails.
contract MaintenanceLogTest {
    MaintenanceLog internal logBook;

    function setUp() public {
        logBook = new MaintenanceLog();
    }

    function testAddEntryStoresFields() public {
        uint256 index = logBook.addEntry("PUMP-01", "Replaced seal and checked pressure");
        require(index == 0, "index");
        require(logBook.entryCount() == 1, "count");

        (
            string memory assetId,
            bytes32 noteHash,
            uint256 timestamp,
            address recorder
        ) = logBook.getEntry(0);

        require(keccak256(bytes(assetId)) == keccak256(bytes("PUMP-01")), "asset");
        require(noteHash == logBook.hashNote("Replaced seal and checked pressure"), "hash");
        require(timestamp > 0, "time");
        require(recorder == address(this), "recorder");
    }

    function testSecondEntryGetsNextIndex() public {
        logBook.addEntry("MOTOR-7", "Cleaned fan cover");
        uint256 index = logBook.addEntry("MOTOR-7", "Checked bearing noise");
        require(index == 1, "index");
        require(logBook.entryCount() == 2, "count");
    }

    function testEmptyAssetReverts() public {
        try logBook.addEntry("", "Checked pressure") {
            revert("expected revert");
        } catch {
            // Expected.
        }
    }

    function testEmptyNoteReverts() public {
        try logBook.addEntry("PUMP-01", "") {
            revert("expected revert");
        } catch {
            // Expected.
        }
    }

    function testMissingEntryReverts() public {
        try logBook.getEntry(0) returns (string memory, bytes32, uint256, address) {
            revert("expected revert");
        } catch {
            // Expected.
        }
    }
}
