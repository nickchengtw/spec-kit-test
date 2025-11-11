# Spec Kit Test

A simple compound interest calculator made by LLM and Spec Kit

## Demo

https://nickchengtw.github.io/spec-kit-test/src/

## Used Models

- gemini-2.5-pro
- gemini-2.5-flash-lite

## Commands

```
/spec.constitution 建立高品質，可被 testable，mininum viable product(MVP)，不要 overdesign，一率使用正體中文
```

```
/spec.spcify 建立一個簡單的複利計算器，輸入本金、利息與每單位時間的配息次數，程式會分別顯示n次配息與連續複利計算的結果，與顯示兩種方法的數學公式，並計算兩方法的差值，計息次數只能是整數。
```

```
/spec.plan 使用純HTML與JavaScript，不要使用前端框架，不須建立後端，請將HTML與JavaScript分於不同檔案。使用bootstrap作為CSS library。
```

## Used Quota

| Model               | Category        | RPM    | TPM               | RPD      |
|----------------------|----------------|--------|-------------------|----------|
| gemini-2.5-pro       | Text-out models | 3 / 2  | 199.9K / 125K     | 50 / 50  |
| gemini-2.5-flash-lite| Text-out models | 8 / 15 | 148.94K / 250K    | 26 / 1K  |
