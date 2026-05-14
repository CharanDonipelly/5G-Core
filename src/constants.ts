/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const PROJECT_DOC = `
# Project Document: PDCP Duplication and Loss Simulator

## 1. Project Overview
The **PDCP Duplication and Loss Simulator** is a specialized simulation tool designed to model the behavior of the Packet Data Convergence Protocol (PDCP) in 5G New Radio (NR) environments. Its primary purpose is to simulate how the network ensures high reliability and low latency by duplicating packets across multiple independent transmission paths (Carrier Aggregation or Dual Connectivity).

In real-world 5G scenarios, network conditions can vary significantly, leading to packet loss. By duplicating data, the system increases the probability that at least one copy of every packet reach the destination. This project provides a simplified yet rigorous C++ model to observe and quantify these effects.

## 2. Project Objective
* **Reliability Modeling**: Simulate packet duplication across two independent paths (Path A and Path B).
* **Failure Analysis**: Model random packet loss on both transmission paths to evaluate system resilience.
* **Integrity Validation**: Implement RX-side duplicate detection and removal to ensure the integrity of the data stream.
* **KPI Quantization**: Track and visualize Key Performance Indicators (KPIs) such as Success Rate, Loss Rate, and Duplicate Count.

## 3. Scope of Work
### Included:
* Packet generation with unique Sequence Numbers (SN).
* Logic for duplication (TX side).
* Independent path loss simulation (Uniform random distribution).
* Robust receiver buffer for duplicate detection.
* Detailed KPI logger and console reporting.

### Not Included:
* Full 5G stack (PHY, MAC, RLC layers).
* Robust encryption/integrity protection (AES/SNOW).
* Real-time network sockets (simulated via local loops).
* User Plane / Control Plane split.

## 4. System Architecture
The system follows a linear pipeline with parallel transmission paths:

1.  **Packet Generator**: Generates synthetic data packets and assigns an incrementing Sequence Number.
2.  **Transmitter (TX PDCP)**: Receives the packet and creates a duplicate. It tags both with the same SN.
3.  **Dual Path Transmission**:
    *   **Path A**: Direct transmission channel with its own loss probability.
    *   **Path B**: Parallel transmission channel with independent loss probability.
4.  **Receiver (RX PDCP)**: Monitors incoming packets. If a packet with SN 'X' arrives and 'X' hasn't been seen, it is accepted. Subsequent arrivals of 'X' are discarded.
5.  **KPI Logger**: Records stats for every transmission attempt.

## 5. Workflow Explanation
1.  **Generation**: A packet starts at the TX.
2.  **Duplication**: The PDCP layer clones the packet.
3.  **Transmission**: Copy 1 is sent via Path A; Copy 2 is sent via Path B.
4.  **Loss Injection**: For each copy, a random number (0-100) is generated. If it's below the User-defined "Loss Probability," the packet is deleted.
5.  **Reception**: The RX side checks its 'Received Set'. 
    *   If the packet is lost on both paths, a "Loss" is recorded.
    *   If it arrives twice, a "Duplicate" is recorded and the second copy is dropped.
    *   If it arrives at least once, a "Success" is recorded.

## 6. Functional Requirements
* **SN Assignment**: Every original packet must have a unique, monotonically increasing 16-bit or 32-bit SN.
* **Cloning**: The duplication logic must create an exact bitwise copy (or shared reference) before transmission.
* **Simulation Engine**: Must support a configurable "Loss %" for each path.
* **Deduplication**: RX must maintain a state of received SNs to prevent higher layers from receiving duplicates.
* **KPI Calculation**: Real-time updates of performance metrics.

## 7. Non-Functional Requirements
* **Performance**: The simulation should handle 10,000+ packets in under 1 second.
* **Readability**: The C++ code should follow standard naming conventions (PascalCase/camelCase) and be well-commented.
* **Scalability**: The design should allow the addition of a "Path C" or "Encryption Layer" with minimal refactoring.

## 8. Technology Stack
* **Language**: C++17 (for improved type safety and performance).
* **Standard Library (STL)**:
    *   \`std::set\` or \`std::unordered_set\` for deduplication.
    *   \`std::vector\` for managing packet buffers.
    *   \`<random>\` for high-quality uniform distribution loss simulation.
    *   \`<iostream>\` and \`<chrono>\` for logging and timing.

## 9. Project Structure
\`\`\`text
/pdcp_sim
  ├── src/
  │   ├── main.cpp          (Execution entry point)
  │   ├── pdcp_tx.cpp       (TX logic)
  │   ├── pdcp_rx.cpp       (RX logic)
  │   └── logger.cpp        (Reporting)
  ├── include/
  │   ├── packet.h          (Packet structure)
  │   ├── simulator.h       (Shared constants)
  ├── output/
  │   └── report.csv        (Exported stats)
  └── README.md
\`\`\`

## 10. Algorithm Explanation
### Packet Duplication
\`\`\`cpp
// Pseudocode
Packet p = Generate(sn++);
Packet p_copy = p; // Direct clone
Send(p, PathA);
Send(p_copy, PathB);
\`\`\`

### Loss Simulation
\`\`\`cpp
bool isLost(float probability) {
    float roll = static_cast<float>(rand()) / RAND_MAX;
    return roll < (probability / 100.0f);
}
\`\`\`

### Duplicate Removal
Using a \`std::set<int> received_sns\`:
1.  On receive Packet(sn):
2.  If \`received_sns.count(sn) == 0\`:
    *   Store sn.
    *   Pass to higher layer.
3.  Else:
    *   Mark as duplicate.
    *   Discard.

## 11. Sample Input and Output
### Input
* Path A Loss: 20%
* Path B Loss: 20%
* Packet Count: 1000

### Output
\`\`\`text
--- Simulation Results ---
Packets Sent: 1000
Success Rate: 96.1%
Total Loss: 39 packets
Duplicates Detected: 638
--- System Status: Healthy ---
\`\`\`

## 12. Test Cases
1.  **Zero Loss Case**: Set loss on both paths to 0%. Expect 100% success rate and 1000 duplicates.
2.  **Total Loss Case**: Set loss on both paths to 100%. Expect 0% success rate.
3.  **High Divergence**: Path A (90% loss), Path B (0% loss). Expect ~100% success.
4.  **Sequential Integrity**: Ensure SNs are processed in the right order at the logger.

## 13. KPI Metrics
* **Success Rate**: \` (Received Count / Total Unique Sent) * 100 \`
* **Loss Rate**: \` (100 - Success Rate) \`
* **Duplicate Count**: Number of times a packet arrived after its first successful copy.

## 14. Limitations
* **Stateless Paths**: Paths do not simulate congestion or bursty errors (simple random model).
* **Zero Latency**: Simulation is purely procedural; does not account for time-variations between Path A and B.
* **No Retries**: Only models PDCP pre-emptive duplication, not RLC-level retransmissions.

## 15. Future Enhancements
* **Ciphering**: Add SNOW-3G or AES-256 simulation.
* **Compression**: Implement RoHC (Robust Header Compression).
* **Burst Loss**: Model Markov-chain based bursty network failures.
* **GUI**: Integrate a real-time monitoring dashboard using a framework like Qt or a Web-Front-end.

## 16. Conclusion
The PDCP Duplication and Loss Simulator demonstrates the critical importance of multi-path reliability in modern telecommunications. By leveraging C++ for efficient data handling and sequence tracking, the project provides a foundational understanding of how 5G networks maintain seamless connectivity in adverse conditions.
`;
