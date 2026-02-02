const express = require('express')
const { v4: uuid } = require('uuid')
const port = 3000
const app = express()
app.use(express.json())


// Array para simular o banco de dados e armazenar os pedidos
const orders = []


// Middleware para checar o ID
const checkOrderId = (request, response, next) => {
    const { id } = request.params

    // Procura o índice (posição) do pedido no array
    const orderIndex = orders.findIndex(order => order.id === id)

    // Se o pedido não for encontrado, retorna 404
    if (orderIndex < 0) {
        // CORREÇÃO: Erro de digitação na mensagem. Padronizando a sintaxe.
        return response.status(404).json({ error: "Order not found." }) 
    }

    // Anexa o pedido e o índice ao objeto request para as próximas funções usarem
    request.orderIndex = orderIndex
    request.order = orders[orderIndex]

    next() //continua a função da rota
}


// ROTA GET: Lista todos os pedidos
app.get('/order', (request, response) => {
    return response.json(orders)
})

// ROTA GET /:id: Retorna um pedido específico
app.get('/order/:id', checkOrderId, (request, response) => {
    return response.json(request.order)
})

// ROTA PUT /order/:id para ATUALIZAR
app.put('/order/:id', checkOrderId, (request, response) => {
    // CORREÇÃO: clientName deve ser desestruturado com 'N' maiúsculo
    const { order, clientName, price } = request.body 
    const index = request.orderIndex
    const id = request.params.id

    const updatedOrder = { // CORREÇÃO: Padronizando o nome da variável para updatedOrder
        id,
        order,
        clientName,
        price,
        status: request.order.status
    }

    // CORREÇÃO: Deve atualizar o array global 'orders', não a variável local 'order'
    orders[index] = updatedOrder 

    // CORREÇÃO: response estava digitado como 'responde'
    return response.json(updatedOrder)

})


// ROTA DELETE /order/:id para EXCLUIR
app.delete('/order/:id', checkOrderId, (request, response) => {
    const index = request.orderIndex // Posição do item no array, injetada pelo middleware

    // Remove 1 elemento do array na posição 'index'
    orders.splice(index, 1)

    // Retorna status 204 No Content para indicar sucesso na exclusão
    return response.status(204).json()
})


// ROTA POST: Cria um novo pedido e salva no array
app.post('/order', (request, response) => {
    try {

    // 1. Desestrutura os dados do corpo da requisição (Body)
    const { order, clientName, price } = request.body

    if(price < 7) throw new Error("O preço mínimo é 7 reais")

    // 2. Cria um novo objeto de pedido com um ID único (usando uuid)
    const newOrder = {
        id: uuid(), // ALTERADO: Agora usando o uuid para ID único
        order,
        clientName,
        price,
        status: "em preparação"
    }

    // 3. Salva o novo pedido no "banco de dados"
    orders.push(newOrder)

    // 4. Retorna o pedido criado
    return response.status(201).json(newOrder)
} catch(err){
    return response.status(400).json({error:err.message})

} finally {
    console.log("Requisição para criar pedido finalizada.")

}

    // CÓDIGO MORTO REMOVIDO: As linhas comentadas e o segundo 'return' foram removidos daqui.
})
app.patch('/order/:id', checkOrderId, (request, response)=>{
    const index = request.orderIndex

// Altera apenas o campo status
orders[index].status = "pronto"

// Retorna o pedido atualizado para confirmação
return response.json(orders[index])

})


app.listen(3000, () => {
    console.log(`Server started on port ${port}`)
})




