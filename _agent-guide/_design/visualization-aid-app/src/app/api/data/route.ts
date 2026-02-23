import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_FILE_PATH = path.join(process.cwd(), 'data', 'data-design.json');

export async function GET() {
  try {
    const fileContent = fs.readFileSync(DATA_FILE_PATH, 'utf-8');
    const data = JSON.parse(fileContent);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error reading data file:', error);
    return NextResponse.json(
      { error: 'Failed to read data file' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json();
    
    data.metadata = {
      ...data.metadata,
      updatedAt: new Date().toISOString(),
    };

    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
    
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error writing data file:', error);
    return NextResponse.json(
      { error: 'Failed to write data file' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { type, payload } = await request.json();
    
    const fileContent = fs.readFileSync(DATA_FILE_PATH, 'utf-8');
    const data = JSON.parse(fileContent);

    switch (type) {
      case 'ADD_ENTITY':
        data.entities.push(payload);
        break;
      case 'UPDATE_ENTITY':
        data.entities = data.entities.map((e: { id: string }) =>
          e.id === payload.id ? payload : e
        );
        break;
      case 'DELETE_ENTITY':
        data.entities = data.entities.filter((e: { id: string }) => e.id !== payload.id);
        data.relationships = data.relationships.filter(
          (r: { from: string; to: string }) => r.from !== payload.id && r.to !== payload.id
        );
        break;
      case 'ADD_RELATIONSHIP':
        data.relationships.push(payload);
        break;
      case 'UPDATE_RELATIONSHIP':
        data.relationships = data.relationships.map((r: { id: string }) =>
          r.id === payload.id ? payload : r
        );
        break;
      case 'DELETE_RELATIONSHIP':
        data.relationships = data.relationships.filter((r: { id: string }) => r.id !== payload.id);
        break;
      default:
        return NextResponse.json(
          { error: 'Unknown operation type' },
          { status: 400 }
        );
    }

    data.metadata = {
      ...data.metadata,
      updatedAt: new Date().toISOString(),
    };

    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
    
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Error processing request:', error);
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    );
  }
}
