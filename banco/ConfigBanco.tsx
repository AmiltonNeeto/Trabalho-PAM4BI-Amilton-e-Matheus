import * as SQLite from 'expo-sqlite';

export interface Jogador {
  ID_JG: number;
  NOME_JG: string;
  TIME_JG: string;
  PONTOS_JG: number;
  ASSISTENCIAS_JG: number;
  REBOTES_JG: number;
}

// Agora garante que SEMPRE retorna um banco válido
export async function openDatabase(): Promise<SQLite.SQLiteDatabase> {
  try {
    return await SQLite.openDatabaseAsync('basket.db');
  } catch (error) {
    console.error('Erro ao abrir o banco de dados:', error);
    throw error;
  }
}

export async function createTableJogador(db: SQLite.SQLiteDatabase): Promise<void> {
  try {
    await db.execAsync(`
      DROP TABLE IF EXISTS TB_JOGADOR;
      CREATE TABLE TB_JOGADOR (
        ID_JG INTEGER PRIMARY KEY AUTOINCREMENT,
        NOME_JG TEXT,
        TIME_JG TEXT,
        PONTOS_JG INTEGER,
        ASSISTENCIAS_JG INTEGER,
        REBOTES_JG INTEGER
      );
    `);
    console.log('Tabela TB_JOGADOR resetada com sucesso.');
  } catch (error) {
    console.error('Erro ao resetar a tabela TB_JOGADOR:', error);
  }
}


export async function insertJogador(
  db: SQLite.SQLiteDatabase,
  nome: string,
  time: string,
  pontos: number,
  assistencias: number,
  rebotes: number
): Promise<void> {
  try {
    await db.runAsync(
      'INSERT INTO TB_JOGADOR (NOME_JG, TIME_JG, PONTOS_JG, ASSISTENCIAS_JG, REBOTES_JG) VALUES (?, ?, ?, ?, ?)',
      nome,
      time,
      pontos,
      assistencias,
      rebotes
    );
  } catch (error) {
    console.error('Erro ao inserir jogador:', error);
  }
}

export async function getJogadores(db: SQLite.SQLiteDatabase): Promise<Jogador[]> {
  try {
    return (await db.getAllAsync('SELECT * FROM TB_JOGADOR')) as Jogador[];
  } catch (error) {
    console.error('Erro ao buscar jogadores:', error);
    return [];
  }
}

export async function deleteJogador(db: SQLite.SQLiteDatabase, id: number): Promise<void> {
  try {
    await db.runAsync('DELETE FROM TB_JOGADOR WHERE ID_JG = ?', id);
  } catch (error) {
    console.error('Erro ao deletar jogador:', error);
  }
}

export async function updateJogador(
  db: SQLite.SQLiteDatabase,
  id: number,
  nome: string,
  time: string,
  pontos: number,
  assistencias: number,
  rebotes: number
): Promise<void> {
  try {
    await db.runAsync(
      `UPDATE TB_JOGADOR 
       SET NOME_JG = ?, TIME_JG = ?, PONTOS_JG = ?, ASSISTENCIAS_JG = ?, REBOTES_JG = ?
       WHERE ID_JG = ?`,
      nome,
      time,
      pontos,
      assistencias, // agora está na ordem certa
      rebotes,
      id
    );
  } catch (error) {
    console.error('Erro ao atualizar jogador:', error);
  }
}
