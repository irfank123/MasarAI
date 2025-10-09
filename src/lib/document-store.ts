// Simple in-memory document store for deployed environments
// In production, you'd replace this with a database or cloud storage

interface StoredDocument {
  id: string;
  patientId: string;
  name: string;
  type: string;
  size: number;
  uploadDate: string;
  status: 'processing' | 'processed' | 'error';
  category: 'assessment' | 'report' | 'medical' | 'other';
  content?: string;
}

class DocumentStore {
  private documents: Map<string, StoredDocument> = new Map();

  addDocument(doc: StoredDocument): void {
    this.documents.set(doc.id, doc);
    console.log(`Document stored: ${doc.id} for patient ${doc.patientId}`);
    console.log(`Total documents in store: ${this.documents.size}`);
    
    // Log all documents in store for debugging
    console.log('All documents in store:');
    this.documents.forEach((storedDoc, id) => {
      console.log(`- ${id}: ${storedDoc.name} (patient: ${storedDoc.patientId})`);
    });
  }

  getDocumentsByPatient(patientId: string): StoredDocument[] {
    const patientDocs: StoredDocument[] = [];
    console.log(`Searching for documents with patientId: ${patientId}`);
    console.log(`Total documents in store: ${this.documents.size}`);
    
    for (const doc of this.documents.values()) {
      console.log(`Checking document: ${doc.id} - patient: ${doc.patientId} (looking for: ${patientId})`);
      if (doc.patientId === patientId) {
        patientDocs.push(doc);
        console.log(`Match found: ${doc.name}`);
      }
    }
    
    console.log(`Found ${patientDocs.length} documents for patient ${patientId}`);
    return patientDocs;
  }

  getDocument(id: string): StoredDocument | undefined {
    console.log(`Looking for document with id: ${id}`);
    const doc = this.documents.get(id);
    if (doc) {
      console.log(`Found document: ${doc.name}`);
    } else {
      console.log(`Document not found with id: ${id}`);
    }
    return doc;
  }

  deleteDocument(id: string): boolean {
    const deleted = this.documents.delete(id);
    console.log(`Document ${id} deleted: ${deleted}`);
    console.log(`Total documents in store: ${this.documents.size}`);
    return deleted;
  }

  clear(): void {
    console.log(`Clearing document store. Had ${this.documents.size} documents.`);
    this.documents.clear();
  }

  getAllDocuments(): StoredDocument[] {
    const allDocs = Array.from(this.documents.values());
    console.log(`Retrieved all ${allDocs.length} documents from store`);
    return allDocs;
  }
}

// Use globalThis to persist across hot reloads in development
declare global {
  var globalDocumentStore: DocumentStore | undefined;
}

// Export singleton instance that persists across hot reloads
export const documentStore: DocumentStore = globalThis.globalDocumentStore || new DocumentStore();

// Store in globalThis for persistence
if (typeof globalThis !== 'undefined') {
  globalThis.globalDocumentStore = documentStore;
}