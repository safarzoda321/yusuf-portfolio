# Проверка проектов Yusuf Safarzoda

Проверено 27 ноября 2026 года. Это анализ доступного исходного кода; приложения не запускались, работоспособность API и production-готовность не подтверждались.

## Marketplace — исходный код доступен

Репозиторий: https://github.com/safarzoda321/exam-marketplace-for-shops

Проверенный commit: `158feb32b4387b7aa6fc81e5c9f2708577d19df1` (ветка `main`). Исходники скачаны только для чтения в `work/research/marketplace`.

### Подтверждённый стек

- Python; Django; Django REST Framework; SimpleJWT; django-filter; drf-yasg; Pillow. Перечень подтверждён [requirements.txt](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/requirements.txt).
- **SQLite**, а не PostgreSQL: именно этот движок выбран в [config/settings.py](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/config/settings.py#L73).
- Docker и Docker Compose: [Dockerfile](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/Dockerfile) использует Python 3.14-slim, устанавливает зависимости и запускает миграции с Django development server; [compose.yaml](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/compose.yaml) содержит единственный сервис `web` на порту 8000.
- Не подтверждены в этом проекте: PostgreSQL, Redis, Celery, Nginx, Gunicorn, WebSocket. Эти названия допустимы в общих навыках пользователя, но нельзя присваивать их Marketplace.

### Архитектура

Монолитное Django REST API: конфигурация в `config`, предметные модели, сериализаторы и ViewSet-классы в одном приложении `marketplace`; маршрутизация через DRF DefaultRouter. [marketplace/urls.py](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/marketplace/urls.py).

JWT вход/обновление токенов, схема API, Swagger UI и ReDoc подключены в [config/urls.py](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/config/urls.py).

### Подтверждённые возможности

- Пользователи с ролями администратора, владельца магазина и покупателя; регистрация и переход в роль продавца.
- Магазины с модерацией, категории, товары с изображениями и остатками; ограничения доступа по владельцу/роли.
- Поиск товаров по названию/описанию, фильтрация и сортировка.
- Корзина, адреса, создание заказа, проверка остатков, статусы позиций заказа и отмена с возвратом остатков.
- Для владельца: сводка магазина, продажи по датам, популярные товары, низкие остатки и статистика заказов. Для администратора: агрегированная сводка.

Доказательства: [models.py](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/marketplace/models.py), [views.py](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/marketplace/views.py), [serializers.py](https://github.com/safarzoda321/exam-marketplace-for-shops/blob/158feb32b4387b7aa6fc81e5c9f2708577d19df1/marketplace/serializers.py).

### Границы утверждений

В оформлении заказа присутствуют `transaction.atomic` и `select_for_update`, но не следует обещать гарантии конкурентного управления остатками: в текущей конфигурации используется SQLite. Не обнаружены платежная интеграция, отдельный frontend, живая демонстрация или автоматические тесты. Docker запускает development server; это не подтверждение production-развёртывания. Для сайта достаточно заметки «Учебный проект · возможности подтверждены исходным кодом» и ссылки на код.

Предлагаемый короткий текст: «REST API маркетплейса: магазины и модерация, каталог, корзина и заказы. Роли пользователей, JWT-аутентификация и статистика магазина. Django · DRF · SQLite · Docker».

## Quiz Platform — репозиторий публично недоступен

Указанный адрес: https://github.com/safarzoda321/exam-quiz

Страница GitHub вернула HTTP 404. Независимая анонимная проверка [GitHub API](https://api.github.com/repos/safarzoda321/exam-quiz) также вернула HTTP 404 и `Not Found`; ответ сохранён в `work/research/quiz-api.json`. Причина неизвестна: это может быть приватность, переименование или отсутствие репозитория. Не утверждать, что проект удалён.

Можно использовать только описание из ТЗ: «Образовательная платформа для проведения тестирования». Технологии, архитектура и функции не подтверждены. Не добавлять предполагаемые тесты/таймеры/рейтинги/аналитику, Django или базы данных.

Рекомендуемая явная подпись на карточке: «Репозиторий недоступен публично (404). Описание — по данным автора; стек и функции не проверены». Ссылку сохранить как «Проверить репозиторий» / «GitHub ↗» рядом с понятным статусом; не обещать рабочее демо.
