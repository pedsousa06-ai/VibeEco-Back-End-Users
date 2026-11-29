/********************************************************************************************************************************************************************************************
 * Objetivo: registra a ofensiva diária do usuário (sequência de dias seguidos com atividade).
 * Regra: concluir uma etapa de missão ou um conteúdo educativo marca o dia de hoje como cumprido.
 *        A tabela só aceita uma linha por usuário e dia (uq_usuario_data_ofensiva), então chamar de novo no mesmo dia não duplica.
 ********************************************************************************************************************************************************************************/
const knex = require("knex")
const knexConfig = require("../../database_config_knex/knex_file.js")
const knexConex = knex(knexConfig.development)

//Marca hoje como dia cumprido. Nunca derruba quem chamou: se falhar, só registra no console.
//Devolve true quando o dia ficou marcado.
const registrarOfensivaHoje = async function (idUsuario) {
    try {
        await knexConex.raw(
            `insert into tbl_ofensiva (id_usuario, data_ofensiva, concluido)
             values (?, curdate(), true)
             on duplicate key update concluido = true`,
            [Number(idUsuario)]
        )
        return true
    } catch (error) {
        console.log("Erro ao registrar ofensiva:", error)
        return false
    }
}

module.exports = { registrarOfensivaHoje }
