include ./.env
export

MAKEFLAGS += --no-print-directory

dev:
	ncu --upgrade && \
	npm i && \
	npm run dev

setup-hooks:
	cp ./.github/hooks/* ./.git/hooks
	chmod +x .git/hooks/pre-commit
