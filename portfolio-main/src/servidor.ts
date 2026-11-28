import "dotenv/config";
import express from "express";

import { prisma } from "./prisma.ts";
const app = express()
const PORTA = (process.env.PORT) || 3000;
app.use((req, res, next)=>{
    next()
});

app.use(express.json());
app.use(express.static("public"));
app.get("/api/perfis", async (req, res) => {
  const perfis = await prisma.perfil.findMany({
    orderBy: { id: "asc" },
    select: {
      id: true,
      nome: true,
      titulo: true,
      _count: { select: { projetos: true, certificados: true } },
    },
  });
  res.json(perfis);
});
app.listen(PORTA, (erro)=>{
    if(erro){
        console.error(`Não liguei na porta ${PORTA}: ${(erro as NodeJS.ErrnoException).code}`);
        process.exit(1);
    }
    console.log(`Profile API no ar: http://localhost:${PORTA}`);
})
