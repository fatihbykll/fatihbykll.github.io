# fatihOS · Tarayıcı uygulamaları / Browser applications

Bu sürümler yalnızca ziyaretçinin cihazında çalışır. Gerçek hesap, ödeme veya kişisel bilgi gerekmez.

These builds run on the visitor’s device. They require no real accounts, payments or personal data.

| Uygulama / App | Runtime | Data |
| --- | --- | --- |
| [Tasks](tasks/) | Angular with local storage | Browser profile |
| [Library](library/) | Flutter Web | In-memory guest session |
| [Cart](cart/) | Django and SQLite on Pyodide | In-memory database |
| [Java](java/) | SimpleHashMap compiled with TeaVM | In-memory map |
| [CSV](csv/) | Python on Pyodide | User-entered sample rows |
| [Course lab](chat/) | Python on Pyodide | Sample text |

The Python runtime is [Pyodide 0.27.7](https://github.com/pyodide/pyodide/tree/0.27.7), distributed under the [MPL 2.0](runtime/LICENSE.txt). The Django archive contains third-party package licenses. The runtime and framework files are served from this site. Browser-only demo settings are unsuitable for a public server.
