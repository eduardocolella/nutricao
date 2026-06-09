NOME DO PROJETO: NUTRICIONAL
OBJETIVO: O objetivo do projeto é desenvolver um aplicativo mobile simples e funcional que calcule a necessidade calórica diária do usuário com base em:

Peso
Altura
Idade
Nível de atividade física

O aplicativo auxilia usuários a entenderem quantas calorias precisam consumir por dia para manter o peso corporal.

FUNCIONALIDADES: Entrada de peso (kg)
Entrada de altura (cm)
Entrada de idade
Entrada do fator de atividade
Exibição explicativa dos fatores de atividade
Cálculo da Taxa Metabólica Basal (TMB)
Cálculo automático das calorias diárias recomendadas
Exibição do resultado na tela
Interface simples e intuitiva
Exibição de imagem ilustrativa acima do título

COMO EXECUTAR: COMO EXECUTAR
Instalar o Node.js

Baixe e instale o Node.js no site oficial:
https://nodejs.org

Criar o projeto com Expo

No terminal, execute:

npx create-expo-app calculadora-nutricional
cd calculadora-nutricional

ESCOPO DO PROJETO COM REQUISITOS FUNCIONAIS:O projeto contempla o desenvolvimento de um aplicativo mobile básico para cálculo de calorias, utilizando:

React Native
Expo
Componentes funcionais
useState para gerenciamento de estado
Interface simples sem uso de listas dinâmicas

O sistema realiza apenas cálculos locais, não utiliza banco de dados e não possui autenticação.
REQUISITOS FUNCIONAIS

RF01 – O sistema deve permitir que o usuário informe o peso em kg.

RF02 – O sistema deve permitir que o usuário informe a altura em cm.

RF03 – O sistema deve permitir que o usuário informe a idade.

RF04 – O sistema deve permitir que o usuário informe o fator de atividade física.

RF05 – O sistema deve exibir na tela os valores de referência dos fatores de atividade.

RF06 – O sistema deve calcular automaticamente a Taxa Metabólica Basal (TMB).

RF07 – O sistema deve calcular as calorias diárias recomendadas com base na TMB e no fator de atividade.

RF08 – O sistema deve exibir o resultado do cálculo na tela.

RF09 – O sistema deve validar se todos os campos foram preenchidos antes do cálculo.

RF10 – O sistema deve exibir uma imagem ilustrativa acima do título principal.