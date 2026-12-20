# Генератор форм на Typescript

[![hexlet-check](https://github.com/strannikhead/typescript-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/strannikhead/typescript-project-81/actions)
[![CI](https://github.com/strannikhead/typescript-project-81/actions/workflows/ci.yml/badge.svg)](https://github.com/strannikhead/typescript-project-81/actions/workflows/ci.yml)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/programs/typescript
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- TypeScript
- Node.js 24 и npm
- Vitest, oxlint и oxfmt

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

```bash
git clone https://github.com/strannikhead/typescript-project-81.git
cd typescript-project-81
npm ci
```

При запуске тестов через Vitest пакет доступен по имени `@hexlet/code` сразу
после установки: экспорт `development` указывает на TypeScript-исходники.
Для запуска через Node.js выполните `make build`: обычный экспорт использует
`dist/index.js`. Команда `npm pack` автоматически выполняет сборку перед созданием
архива пакета; в архив входят и JavaScript, и исходники TypeScript.

## Использование

Исходный код находится в `src`.

Метод `HexletCode.formFor()` создаёт HTML-форму для объекта-шаблона:

```typescript
import HexletCode from '@hexlet/code';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

HexletCode.formFor(template, {}, () => {});
// <form action="#" method="post"></form>

HexletCode.formFor(template, { url: '/users' }, () => {});
// <form action="/users" method="post"></form>
```

Callback получает конструктор формы. Метод `input()` добавляет поле со значением
из шаблона, а опция `as: 'textarea'` создаёт многострочное поле:

```typescript
const form = HexletCode.formFor(template, { url: '/users', method: 'post' }, (f) => {
  f.input('name', { class: 'user-input' });
  f.input('job', {
    as: 'textarea',
    rows: 50,
    cols: 50,
    label: 'Profession',
    labelHtml: { class: 'label-lg' },
  });
  f.submit('Wow');
});

console.log(form);
```

Результат (переносы строк добавлены для читаемости):

```html
<form action="/users" method="post">
  <label for="name">Name</label>
  <input name="name" type="text" value="rob" class="user-input" />
  <label for="job" class="label-lg">Profession</label>
  <textarea cols="50" rows="50" name="job">hexlet</textarea>
  <input type="submit" value="Wow" />
</form>
```

Каждый вызов `input()` добавляет подпись перед полем. По умолчанию текст подписи —
имя поля с заглавной первой буквой. Опция `label` задаёт свой текст,
а `labelHtml` — атрибуты тега `<label>`. Эти опции не попадают в атрибуты самого поля.

Метод `submit()` добавляет кнопку `<input type="submit" value="Save">`.
Первым аргументом можно передать другой текст, например `submit('Wow')`.

Элементы выводятся в порядке вызовов `input()` и `submit()`. Дополнительные атрибуты передаются
в HTML и переопределяют стандартные значения. По умолчанию `input` имеет
`type="text"`, а `textarea` — `cols="20"` и `rows="40"`.
Если поля нет в шаблоне, возникает ошибка, например:
`Field 'age' does not exist in the template.`

Конструктор хранит структуру формы в виде данных, а функция `renderForm()`
преобразует её в HTML с помощью внутреннего класса `Tag`.

Команды разработки:

| Команда              | Назначение                                                    |
| -------------------- | ------------------------------------------------------------- |
| `make install`       | Установка зависимостей через `npm ci`                         |
| `make lint`          | Проверка кода oxlint и форматирования oxfmt                   |
| `make lint-fix`      | Форматирование и автоматическое исправление замечаний линтера |
| `make typecheck`     | Проверка типов исходников, тестов и конфигурации Vitest       |
| `make test`          | Однократный запуск тестов Vitest                              |
| `make test-watch`    | Автоматический перезапуск тестов при изменениях               |
| `make test-coverage` | Тесты с проверкой порогов покрытия                            |
| `make build`         | Сборка JavaScript и деклараций типов в `dist`                 |

Тесты находятся в `__tests__`. Дополнительные файлы для тестов следует хранить в `__fixtures__`.
Для разработки через тесты используйте `make test-watch`: сначала добавьте падающий тест,
затем реализуйте нужное поведение и выполните рефакторинг.

Пороги покрытия заданы в `vitest.config.ts`: не менее 80% строк, функций, ветвей и выражений.
В покрытие включены все файлы `src/**/*.ts`, кроме точки входа `src/index.ts`.
HTML-отчёт создаётся в `coverage/index.html`.

GitHub Actions запускает установку зависимостей, линтер, проверку форматирования,
проверку типов, сборку и тесты с покрытием при каждом push и pull request.
Если покрытие ниже порога, `make test-coverage` завершается с ошибкой и CI становится красным.

Настройки основаны на [эталонном репозитории Hexlet](https://github.com/hexlet-boilerplates/typescript-package).

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
