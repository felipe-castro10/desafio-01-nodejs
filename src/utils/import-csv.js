import { stringify } from "csv-stringify";
import fs from "node:fs";
import { parse } from 'csv-parse';

const databasePath = new URL('../tasks.csv', import.meta.url);

export function importCsv(data) {



  //criar o writter CSV
  const csvStream = stringify(data, {
    header: true,
    columns: ['id', 'title', 'description', 'created_at', 'updated_at', 'completed_at']
  });

  csvStream.pipe(fs.createWriteStream(databasePath));


  //escreve cada linha manualmente
  for (const dat of data) {
    csvStream.write(dat);
  }

  csvStream.end(() => console.log("CSV salvo com sucesso!!"));



}

export async function writerCSV() {
  return new Promise((resolve) => {
    const resultados = [];

    // Se o arquivo não existir, cria e retorna vazio
    if (!fs.existsSync(databasePath)) {
      fs.writeFileSync(databasePath, '');
      return resolve([]);
    }

    fs.createReadStream(databasePath)
      .pipe(parse({ columns: true, skip_empty_lines: true }))
      .on('data', (row) => resultados.push(row))
      .on('end', () => resolve(resultados))
      .on('error', (err) => {
        console.error('❌ Erro ao ler CSV:', err.message);
        resolve([]); // 👈 Retorna array vazio no erro
      });
  });

}
