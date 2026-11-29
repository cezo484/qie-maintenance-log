// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title MaintenanceLog
/// @notice A small public maintenance log for QIE mainnet.
/// @dev Entries are append-only. The note text is hashed on-chain and also
/// emitted in the event so a public app can show the readable note while the
/// stored hash lets anyone check that the note was not changed later.
contract MaintenanceLog {
    struct Entry {
        string assetId;
        bytes32 noteHash;
        uint256 timestamp;
        address recorder;
    }

    Entry[] private _entries;

    event EntryAdded(
        uint256 indexed index,
        string assetId,
        bytes32 indexed noteHash,
        string note,
        uint256 timestamp,
        address indexed recorder
    );

    error EmptyAssetId();
    error EmptyNote();
    error IndexOutOfRange(uint256 index, uint256 count);

    /// @notice Add one maintenance entry.
    /// @param assetId Short asset identifier, for example "PUMP-01".
    /// @param note Short maintenance note. Keep private data off-chain.
    /// @return index The index of the new entry.
    function addEntry(string calldata assetId, string calldata note)
        external
        returns (uint256 index)
    {
        if (bytes(assetId).length == 0) revert EmptyAssetId();
        if (bytes(note).length == 0) revert EmptyNote();

        bytes32 noteHash = keccak256(bytes(note));
        index = _entries.length;

        _entries.push(
            Entry({
                assetId: assetId,
                noteHash: noteHash,
                timestamp: block.timestamp,
                recorder: msg.sender
            })
        );

        emit EntryAdded(index, assetId, noteHash, note, block.timestamp, msg.sender);
    }

    /// @notice Number of maintenance entries stored so far.
    function entryCount() external view returns (uint256) {
        return _entries.length;
    }

    /// @notice Read one entry by index.
    function getEntry(uint256 index)
        external
        view
        returns (
            string memory assetId,
            bytes32 noteHash,
            uint256 timestamp,
            address recorder
        )
    {
        if (index >= _entries.length) revert IndexOutOfRange(index, _entries.length);
        Entry storage entry = _entries[index];
        return (entry.assetId, entry.noteHash, entry.timestamp, entry.recorder);
    }

    /// @notice Hash a note the same way addEntry does.
    function hashNote(string calldata note) external pure returns (bytes32) {
        return keccak256(bytes(note));
    }
}
