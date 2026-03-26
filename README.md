# User Dashboard

React-приложение для отображения и поиска пользователей с API https://dummyjson.com/users.

## Что реализовано

- Кастомный хук `useFetch(url)` с состояниями `data`, `loading`, `error`
- Кастомный хук `useDebounce(value, delay)` для задержки поиска
- `UserContext` + `UserProvider` для передачи пользователей и статусов запроса
- Отображение пользователей через `map`
- Карточка пользователя с полями:
	- `firstName`
	- `lastName`
	- `age`
	- `email`
	- `image`
- Состояния интерфейса:
	- `Loading`
	- `Error`
	- `Empty state`
- Поиск без учета регистра по `firstName` и `lastName`

## Структура проекта

```txt
src
 ├ hooks/
 │   ├ useFetch.js
 │   ├ useDebounce.js
 ├ context/
 │   └ UserContext.jsx
 ├ components/
 │   └ UserCard/
 ├ pages/
 │   └ UsersPage.jsx
```

## Запуск проекта

```bash
npm install
npm run dev
```

## Проверка перед сдачей

```bash
npm run lint
npm run build
```
