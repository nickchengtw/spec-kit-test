# Research: Compound Interest Calculator

## 1. JavaScript Testing Framework

- **Task**: Research and select a suitable JavaScript testing framework for unit testing the calculation logic of the compound interest calculator.
- **Decision**: Use **Jest**.
- **Rationale**:
    - **Simplicity**: Jest is known for its "zero-configuration" setup, making it easy to integrate into a simple project without a complex build pipeline.
    - **All-in-One**: It includes a test runner, assertion library (expect), and mocking capabilities out of the box. This avoids the need to choose and configure multiple libraries.
    - **Node.js Environment**: Jest tests run in a Node.js environment, which is ideal for testing pure calculation logic without needing to simulate a browser (DOM). This makes the tests faster and more reliable.
    - **Alignment with "Testable" Principle**: It directly supports the project's constitutional principle of ensuring all functionality is testable by providing a robust and straightforward framework for writing unit tests.
- **Alternatives Considered**:
    - **Mocha + Chai**: A popular and flexible combination, but requires integrating two separate libraries. For this project's simple needs, Jest's integrated solution is more efficient.
    - **Jasmine**: Another solid "all-in-one" framework, but Jest is often considered to have a slightly better developer experience and is more widely used in modern JavaScript projects.
