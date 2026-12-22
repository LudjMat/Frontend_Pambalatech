<template>
  <form @submit.prevent="submit">
    <v-text-field
      v-model="name.value.value"
      :counter="50"
      :error-messages="name.errorMessage.value"
      label="Nome do Produto"
    ></v-text-field>

    <v-text-field
      v-model="description.value.value"
      :counter="300"
      :error-messages="description.errorMessage.value"
      label="Descrição do produto"
    ></v-text-field>

    <v-text-field
      v-model="phone.value.value"
      :counter="9"
      :error-messages="phone.errorMessage.value"
      label="Numero de telefone"
    ></v-text-field>

    <v-text-field
      v-model="email.value.value"
      :error-messages="email.errorMessage.value"
      label="E-mail"
    ></v-text-field>

    <v-select
      v-model="select.value.value"
      :error-messages="select.errorMessage.value"
      :items="items"
      label="Categorias"
    ></v-select>

    <v-select
      v-model="select.value.value"
      :error-messages="select.errorMessage.value"
      :items="tag"
      label="Tag"
    ></v-select>

    <v-checkbox
      v-model="checkbox.value.value"
      :error-messages="checkbox.errorMessage.value"
      label="Vender"
      type="checkbox"
      value="1"
      indent-details
    ></v-checkbox>

    <v-checkbox
      v-model="checkbox.value.value"
      :error-messages="checkbox.errorMessage.value"
      label="Leiloar"
      type="checkbox"
      value="2"
      indent-details
    ></v-checkbox>

    <v-btn
      class="me-4"
      type="submit"
    >
      Cadastrar
    </v-btn>

    <v-btn @click="handleReset">
      Limpar
    </v-btn>
  </form>
</template>
<script setup>
  import { ref } from 'vue'
  import { useField, useForm } from 'vee-validate'

  const { handleSubmit, handleReset } = useForm({
    validationSchema: {
      name (value) {
        if (value?.length >= 2) return true

        return 'O nome deve conter pelo menos 2 caracteres'
      },
      phone (value) {
        if (/^[0-9-]{9,}$/.test(value)) return true

        return 'O número de telefone deve possuir 9 digitos'
      },
      email (value) {
        if (/^[a-z.-]+@[a-z.-]+\.[a-z]+$/i.test(value)) return true

        return 'O email deve ser válido.'
      },
      select (value) {
        if (value) return true

        return 'Selecciona uma categoria'
      },
      checkbox (value) {
        if (value === '1') return true

        return 'Must be checked.'
      },
    },
  })
  const name = useField('name')
  const phone = useField('phone')
  const description = useField('description')
  const email = useField('email')
  const select = useField('select')
  const checkbox = useField('checkbox')

  const items = ref([
    'Telemoveis',
    'Computadores',
    'Video jogos',
    'Smartwatches',
    'Smart Home',
  ])

  const tag = ref([
    'Novo',
    'Senmi-novo',
    'Usado',
    'Usado danificado',
  ])

  const submit = handleSubmit(values => {
    alert(JSON.stringify(values, null, 2))
  })
</script>