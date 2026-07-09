import fs from 'fs';
import path from 'path';
import giz from 'giz'
import trataErros from './erros/funcoesErro.js';
import { contaPalavras } from './index.js';
import { montaSaidaArquivo } from './helpers.js';
import { Command } from 'commander';

const program = new Command();
program 
    .version('0.0.1')
    .option('-t, --texto <string> ', 'caminho do texto a ser processado')
    .option('-d, --destino <string>','caminho da pasta onde salvar o arquivo resultados' )
    .action((option) => {
        const {texto, destino} = option;

        if (!texto || !destino){
            console.error('erro: inserir destino e origen ')
            program.help();
            return;
        }
        const caminhoTexto = path.resolve(texto);
        const caminhoDestinho = path.resolve(destino);
        try{
            processaArquiivo(caminhoTexto, caminhoDestinho);
            console.log('texto processado com sucesso');

        }catch(erro){
            console.log('ocorreu um erro no processamento', erro);

        }


    })
program.parse();



function processaArquiivo(texto, destino){

    fs.readFile(texto, 'utf-8', (erro, texto)=>{
        try {
            if (erro) throw erro
            const resultado = contaPalavras(texto); 
            criaESalvaArquivo(resultado, destino);
        } catch (erro) {
          trataErros(erro);        
        }
    })
}

async function criaESalvaArquivo(listaPalavras, destino){
    const arquivoNovo = `${destino}/resultado.txt`;
    const textoPalavras = montaSaidaArquivo(listaPalavras)
    try{
        await fs.promises.writeFile(arquivoNovo, textoPalavras)
        console.log('arquivo criado')
    }catch(erro){
        throw erro;

    }
}