# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation "Menu principal" [ref=e4]:
    - generic [ref=e5]:
      - link "Home" [ref=e6] [cursor=pointer]:
        - /url: /
        - generic [ref=e7]: 🏠
        - generic [ref=e8]: Home
      - link "Histórico" [active] [ref=e9] [cursor=pointer]:
        - /url: /historico
        - generic [ref=e10]: 📋
        - generic [ref=e11]: Histórico
  - generic [ref=e12]:
    - banner [ref=e13]:
      - generic [ref=e14]:
        - button "Abrir menu" [ref=e15] [cursor=pointer]
        - generic [ref=e20]: 🔗 Encurtador de URL
    - main [ref=e21]:
      - generic [ref=e23]:
        - heading "Histórico" [level=1] [ref=e24]
        - paragraph [ref=e25]: Suas URLs encurtadas
        - generic [ref=e26]:
          - generic [ref=e27]: 🔗
          - heading "Nenhuma URL encurtada ainda" [level=2] [ref=e28]
          - paragraph [ref=e29]: Comece criando seu primeiro link curto!
          - link "Encurtar URL" [ref=e30] [cursor=pointer]:
            - /url: /
```