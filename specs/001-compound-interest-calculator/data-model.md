# Data Model: Compound Interest Calculator

This document defines the key data entities for the Compound Interest Calculator feature. As this is a client-side application, these entities represent the structure of data used within the JavaScript logic.

## 1. CalculationParameters

Represents the input values provided by the user.

| Attribute | Type | Validation Rules | Description |
| :--- | :--- | :--- | :--- |
| `principal` | Number | Must be a positive number. | The initial amount of money. |
| `annualRate` | Number | Must be a positive number. | The annual interest rate (e.g., 5 for 5%). |
| `compoundingFrequency` | Integer | Must be a positive integer. | The number of times interest is compounded per year. |
| `years` | Number | Must be a positive number. | The number of years the money is invested for. |

## 2. CalculationResult

Represents the output values calculated by the application.

| Attribute | Type | Description |
| :--- | :--- | :--- |
| `periodicAmount` | Number | The final amount calculated using the periodic compounding formula. |
| `continuousAmount` | Number | The final amount calculated using the continuous compounding formula. |
| `difference` | Number | The absolute difference between `periodicAmount` and `continuousAmount`. |
