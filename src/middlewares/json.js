export async function json(req, res) {
  const buffers = [];

  //percorre toda informação que é inserida no body e insere no array buffers
  for await (const chunk of req) {
    buffers.push(chunk);
  }

  //para caso haja nenhum dado no corpo, o sistema retornar nulo, se não dá erro input JSON
  try {
    req.body = JSON.parse(Buffer.concat(buffers).toString());
  } catch {
    req.body = null;
  }
  res.setHeader('Content-type', 'application/json');
}