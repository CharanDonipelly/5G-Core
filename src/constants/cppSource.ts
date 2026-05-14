/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const CPP_SOURCE = {
  packet: `
#ifndef PACKET_H
#define PACKET_H

#include <string>

struct Packet {
    uint32_t sn;          // Sequence Number
    std::string payload;  // Data payload
    bool isDuplicate;     // Meta-flag for logging
};

#endif
`,
  tx: `
#include "packet.h"
#include <vector>

class PDCP_Transmitter {
private:
    uint32_t nextSN = 0;

public:
    // Takes data and produces two identical packets (Duplication)
    std::pair<Packet, Packet> processPacket(const std::string& data) {
        Packet p1 = { nextSN, data, false };
        Packet p2 = { nextSN, data, true }; // Duplicate copy
        
        nextSN++;
        return { p1, p2 };
    }
};
`,
  rx: `
#include "packet.h"
#include <unordered_set>
#include <iostream>

class PDCP_Receiver {
private:
    std::unordered_set<uint32_t> receivedSNs;
    uint32_t duplicatesFound = 0;
    uint32_t packetsDelivered = 0;

public:
    void receive(const Packet& p) {
        // Deduplication Logic
        if (receivedSNs.find(p.sn) == receivedSNs.end()) {
            receivedSNs.insert(p.sn);
            packetsDelivered++;
            // std::cout << "[RX] Packet " << p.sn << " delivered to upper layer.\\n";
        } else {
            duplicatesFound++;
            // std::cout << "[RX] Duplicate packet " << p.sn << " discarded.\\n";
        }
    }

    uint32_t getDuplicates() const { return duplicatesFound; }
    uint32_t getDelivered() const { return packetsDelivered; }
};
`,
  main: `
#include <iostream>
#include <vector>
#include <random>
#include <iomanip>
#include "packet.h"

// Note: In a real project, these would be in separate source files
// Including logic for demonstration purposes in the main simulation loop

int main() {
    const int TOTAL_PACKETS = 1000;
    const float PATH_A_LOSS = 20.0f; // 20% loss
    const float PATH_B_LOSS = 20.0f; // 20% loss

    PDCP_Transmitter tx;
    PDCP_Receiver rx;

    // Random Number Generation for Loss Simulation
    std::random_device rd;
    std::mt19937 gen(rd());
    std::uniform_real_distribution<> dis(0.0, 100.0);

    std::cout << "Starting PDCP Duplication Simulation...\\n";
    std::cout << "Config: PathA Loss=" << PATH_A_LOSS << "%, PathB Loss=" << PATH_B_LOSS << "%\\n\\n";

    for (int i = 0; i < TOTAL_PACKETS; ++i) {
        // 1. TX Processing (Duplication)
        auto [pktA, pktB] = tx.processPacket("SensorData_" + std::to_string(i));

        // 2. Path A Transmission
        if (dis(gen) > PATH_A_LOSS) {
            rx.receive(pktA);
        }

        // 3. Path B Transmission
        if (dis(gen) > PATH_B_LOSS) {
            rx.receive(pktB);
        }
    }

    // KPI Calculation
    uint32_t delivered = rx.getDelivered();
    uint32_t dupes = rx.getDuplicates();
    float successRate = (static_cast<float>(delivered) / TOTAL_PACKETS) * 100.0f;

    std::cout << "--- Simulation Results ---\\n";
    std::cout << "Packets Sent:      " << TOTAL_PACKETS << "\\n";
    std::cout << "Packet Delivered:  " << delivered << "\\n";
    std::cout << "Packets Lost:      " << (TOTAL_PACKETS - delivered) << "\\n";
    std::cout << "Duplicates Found:  " << dupes << "\\n";
    std::cout << std::fixed << std::setprecision(2);
    std::cout << "Success Rate:      " << successRate << "%\\n";
    std::cout << "--------------------------\\n";

    return 0;
}
`
};
