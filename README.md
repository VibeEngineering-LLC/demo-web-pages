# demo-web-pages

Публичные демо-страницы **VibeEngineering-LLC**. Проект не связан с упомянутыми
сторонними производителями и не одобрен ими. Названия принадлежат
правообладателям. Каждая демонстрация — в своей
подпапке; все страницы статические и обслуживаются через GitHub Pages.

**Витрина:** https://vibeengineering-llc.github.io/demo-web-pages/ (плакатный дизайн, `index.html` + `styles/showcase.css`; прежний адрес `showcase-poster/` переадресует сюда)

## Демонстрации

| Демо | Описание | Страница |
|---|---|---|
| [delegation-economics](delegation-economics/) | Замер экономии контекста frontier-модели при делегировании bulk-работы на локальную Qwen3-Coder 30B + модель падений (порог N_switch до solo) | https://vibeengineering-llc.github.io/demo-web-pages/delegation-economics/ |
| [atomfast-retry-delay-sweep](atomfast-retry-delay-sweep/) | Sanity-прогон BLE `retry_delay` (1400–1800 мс, 4×30 с/точка) на дозиметре AtomFast | https://vibeengineering-llc.github.io/demo-web-pages/atomfast-retry-delay-sweep/ |
| [atomfast-prod-sweep](atomfast-prod-sweep/) | Production-серия `retry_delay` 500–2500 мс × 10 итераций × 10–20 мин мониторинга (21/21 точка) | https://vibeengineering-llc.github.io/demo-web-pages/atomfast-prod-sweep/ |
| [chemtrails-physics-check](chemtrails-physics-check/) | Физическая проверка гипотезы распыления для видимых следов за самолётами: условие образования (ERA5), оптика, масса вещества, перенос, оседание, приземный воздух (IMPROVE); расчёты пересчитываются по свёрнутым блокам | https://vibeengineering-llc.github.io/demo-web-pages/chemtrails-physics-check/ |

## Структура

```
demo-web-pages/
├── index.html                       витрина со ссылками на все демо
├── atomfast-retry-delay-sweep/      sanity-прогон retry_delay
│   ├── index.html
│   └── README.md
└── atomfast-prod-sweep/             production-серия retry_delay
    └── index.html
```

## Как добавить новую демо-страницу

1. Создать подпапку `<имя-демо>/` с `index.html` (ссылки внутри — относительные).
2. Добавить карточку в корневой `index.html` и строку в таблицу выше.
3. `git commit` + `git push` в `main` — GitHub Pages обновится автоматически.

## Лицензия / License

Правообладатель — Verter73. / Rights holder: Verter73.

- Исходный код (HTML, CSS, JavaScript, Python и другой код) — лицензия MIT, текст в [LICENSE](LICENSE).
  Source code (HTML, CSS, JavaScript, Python and other code) — MIT License, see [LICENSE](LICENSE).
- Тексты, рисунки, графики и данные, созданные правообладателем, — CC BY 4.0, текст в
  [LICENSE-CC-BY-4.0.txt](LICENSE-CC-BY-4.0.txt).
  Texts, figures, charts and data created by the rights holder — CC BY 4.0, see
  [LICENSE-CC-BY-4.0.txt](LICENSE-CC-BY-4.0.txt).
- Материалы третьих лиц (статьи, данные, изображения, шрифты, библиотеки) под эти лицензии не подпадают, даже если
  источник на странице не указан: для них действуют условия их правообладателей.
  Third-party materials (articles, data, images, fonts, libraries) are not covered by these licenses, even where the
  source is not stated on the page; their own terms apply.

## Провенанс

Консолидировано из ранее раздельных публичных репозиториев
`VibeEngineering-LLC/atomfast-retry-delay-sweep` и
`VibeEngineering-LLC/atomfast-prod-sweep`. HTML-файлы перенесены побайтово;
у retry-delay обновлена устаревшая ссылка «Отчёт» на новое расположение.