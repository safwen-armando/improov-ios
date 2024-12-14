# Improov App

This repository is part of a larger ecosystem and requires [improov-web](https://github.com/improov-homes/improov-web) to be running for full functionality. To ensure
seamless integration, make sure to start the improov-web containers before working with this repository. Additionally,
the branch naming conventions and coding standards used in the improov-web repository apply to this repository as well.

## Environment Setup
- Run the following commands:
  ```sh
  npm install
  npm run dev
  ```
- Or run `make`.

## Setting Up Git Hooks:

- Run the following commands:
  ```bash
  cp ./.github/hooks/* ./.git/hooks
  chmod +x .git/hooks/pre-commit
  ```
- Or run `make setup-hooks`.
