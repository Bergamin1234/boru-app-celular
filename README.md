# 📱 BORÜ Centro de Combate — Aplicativo Mobile Oficial (Código 100% Independente)

Este projeto na sua Área de Trabalho (`Desktop\boru-app-celular`) é o **código-fonte 100% independente do Aplicativo Mobile do CT BORÜ**, desenvolvido exclusivamente para dispositivos móveis e publicação na **Google Play Store (Android)** e **App Store / PWA (iOS)**.

Diferente do site institucional da academia, este aplicativo **não carrega a página institucional de vendas** — ele abre diretamente na **Central Mobile de Acessos** com as 3 opções oficiais:

---

## 🎯 As 3 Opções da Página Inicial (`/`)

1. **🥊 Acesso para ALUNOS (Maior Destaque — Card Principal)**:
   - Rota: `/portal`
   - Inclui botão em destaque para entrada no **Portal do Aluno Completo** (Treinos, Check-in, Frequência & %, Conquistas Nak Muay, Contratos, Mural de Avisos, Loja & Lanches, Points & Prêmios, Mensalidade, Torneios, Ranking e Desempenho) + atalho expansível de **Check-in Expresso Rápido**.
2. **🥋 Acesso para Professores**:
   - Rota: `/professor`
   - Abre o login exclusivo no **Modo Professor / Instrutor** e direciona automaticamente para a **Chamada Diária em Duas Colunas (Split-List)**, mantendo apenas os 6 módulos operacionais do professor (`Leads & Aulas Exp.`, `Alunos`, `Chamada`, `Game`, `Avisos` e `Loja`).
3. **👑 Acesso de Administradores**:
   - Rota: `/admin`
   - Abre o login executivo no **Modo Administrador** com acesso total aos 8 módulos, incluindo **Gestão Financeira (Despesas OPEX & Investimentos CAPEX, DRE, Livro-Caixa)** e **Gestão de Professores & Equipe**.

---

## 🚀 Como Executar no Computador

Basta dar dois cliques no atalho da sua Área de Trabalho:
- **`Iniciar_Boru_App_Celular.bat`** (ou `Desktop\boru-app-celular\iniciar.bat`)

Ou via terminal:
```bash
cd frontend
npm run dev
```

---

## 📦 Como Gerar o Aplicativo para a Google Play Store (`.aab` / `.apk`)

O projeto já vem pré-configurado com `manifest.json` e `capacitor.config.json` (`com.boru.centrodecombate.app`).

### Opção A — Via Capacitor (Android Studio Nativo)
```bash
cd frontend
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build
npx cap add android
npx cap sync
npx cap open android
```
No Android Studio, clique em **Build > Generate Signed Bundle / APK > Android App Bundle (`.aab`)** para enviar ao Google Play Console.

### Opção B — Via PWABuilder / TWA (Trusted Web Activity)
1. Hospede a pasta `frontend` na Vercel (ex: `app.boru.com.br`).
2. Acesse [pwabuilder.com](https://www.pwabuilder.com), insira a URL do app e clique em **Package for Stores > Android (Google Play)** para baixar o pacote `.aab` assinado pronto para a Play Store.
