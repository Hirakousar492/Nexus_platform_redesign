import React, { useState } from 'react';
import { DocumentCard } from '../../components/documents/DocumentCard';
import { DocumentUpload } from '../../components/documents/DocumentUpload';
import { SignaturePad } from '../../components/documents/SignaturePad';
import { Card } from '../../components/ui/Card';
import { DocumentChamber } from '../../types/documents';
import { 
  FileText, 
  Grid, 
  List, 
  Search, 
  Filter, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  FileSignature,
  FolderOpen,
  Upload,
  Download,
  MoreVertical,
  ChevronDown,
  X,
  Eye,
  Pen,
  Trash2,
  Share2,
  Star,
  StarOff,
  Archive
} from 'lucide-react';

export const DocumentChamberPage: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentChamber[]>([
    {
      id: 'doc-1',
      name: 'Term Sheet - Series A.pdf',
      type: 'pdf',
      size: '2.3 MB',
      lastModified: '2 days ago',
      shared: true,
      url: '#',
      ownerId: 'user-1',
      status: 'signed',
      uploadedBy: 'You',
      uploadedAt: new Date(Date.now() - 172800000).toISOString(),
      signatories: [
        {
          id: 'sig-1',
          documentId: 'doc-1',
          signerName: 'John Investor',
          signatureData: '',
          signedAt: new Date(Date.now() - 86400000).toISOString(),
          signerEmail: 'john@investor.com',
        },
      ],
    },
    {
      id: 'doc-2',
      name: 'Investment Agreement - Draft.pdf',
      type: 'pdf',
      size: '3.1 MB',
      lastModified: '1 day ago',
      shared: true,
      url: '#',
      ownerId: 'user-1',
      status: 'in-review',
      uploadedBy: 'You',
      uploadedAt: new Date(Date.now() - 86400000).toISOString(),
      signatories: [],
    },
    {
      id: 'doc-3',
      name: 'Privacy Policy - v2.docx',
      type: 'docx',
      size: '0.5 MB',
      lastModified: '1 week ago',
      shared: false,
      url: '#',
      ownerId: 'user-1',
      status: 'draft',
      uploadedBy: 'You',
      uploadedAt: new Date(Date.now() - 604800000).toISOString(),
      signatories: [],
    },
    {
      id: 'doc-4',
      name: 'NDA - Confidential.pdf',
      type: 'pdf',
      size: '1.2 MB',
      lastModified: '3 days ago',
      shared: true,
      url: '#',
      ownerId: 'user-1',
      status: 'signed',
      uploadedBy: 'You',
      uploadedAt: new Date(Date.now() - 259200000).toISOString(),
      signatories: [
        {
          id: 'sig-2',
          documentId: 'doc-4',
          signerName: 'Sarah Chen',
          signatureData: '',
          signedAt: new Date(Date.now() - 172800000).toISOString(),
          signerEmail: 'sarah@techstart.com',
        },
      ],
    },
    {
      id: 'doc-5',
      name: 'Financial Projections Q1.xlsx',
      type: 'xlsx',
      size: '0.8 MB',
      lastModified: '5 hours ago',
      shared: false,
      url: '#',
      ownerId: 'user-1',
      status: 'draft',
      uploadedBy: 'You',
      uploadedAt: new Date().toISOString(),
      signatories: [],
    },
  ]);

  const [selectedDocument, setSelectedDocument] = useState<DocumentChamber | null>(null);
  const [showSignaturePad, setShowSignaturePad] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [starredDocs, setStarredDocs] = useState<string[]>([]);

  const handleFileSelect = (file: File) => {
    console.log('File selected:', file.name);
  };

  const handleUpload = (files: File[]) => {
    const newDocs: DocumentChamber[] = files.map((file) => ({
      id: 'doc-' + Date.now() + Math.random(),
      name: file.name,
      type: file.name.split('.').pop() || 'pdf',
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      lastModified: 'Just now',
      shared: false,
      url: '#',
      ownerId: 'user-1',
      status: 'draft' as const,
      uploadedBy: 'You',
      uploadedAt: new Date().toISOString(),
      signatories: [],
    }));
    setDocuments([...documents, ...newDocs]);
    setShowUploadModal(false);
  };

  const handleSignDocument = (doc: DocumentChamber) => {
    setSelectedDocument(doc);
    setShowSignaturePad(true);
  };

  const handleSignatureComplete = (signatureData: string) => {
    if (selectedDocument) {
      const updatedDocs = documents.map((doc) =>
        doc.id === selectedDocument.id
          ? {
              ...doc,
              status: 'signed' as const,
              signatories: [
                ...(doc.signatories || []),
                {
                  id: 'sig-' + Date.now(),
                  documentId: doc.id,
                  signerName: 'You',
                  signatureData,
                  signedAt: new Date().toISOString(),
                  signerEmail: 'you@example.com',
                },
              ],
            }
          : doc
      );
      setDocuments(updatedDocs);
      setShowSignaturePad(false);
      setSelectedDocument(null);
    }
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments(documents.filter((doc) => doc.id !== docId));
  };

  const handleDownloadDocument = (docId: string) => {
    console.log('Downloading document:', docId);
  };

  const handleViewDocument = (doc: DocumentChamber) => {
    setSelectedDocument(doc);
    setShowPreviewModal(true);
  };

  const toggleStar = (docId: string) => {
    setStarredDocs(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: documents.length,
    signed: documents.filter((d) => d.status === 'signed').length,
    inReview: documents.filter((d) => d.status === 'in-review').length,
    draft: documents.filter((d) => d.status === 'draft').length,
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'signed': return <CheckCircle size={14} className="text-emerald-600" />;
      case 'in-review': return <AlertCircle size={14} className="text-amber-600" />;
      default: return <Clock size={14} className="text-blue-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-indigo-50/30 p-6">
      
      {/* Hero Section */}
      <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-950 shadow-2xl">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-grid-16"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent"></div>
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative px-8 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl"></div>
                <div className="relative w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl">
                  <FileText size={36} className="text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
                  Document Chamber
                </h1>
                <div className="flex items-center gap-4 text-indigo-200">
                  <span className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    <span className="font-medium">{stats.total} total documents</span>
                  </span>
                  <span className="w-1 h-1 bg-indigo-400/50 rounded-full"></span>
                  <span className="flex items-center gap-2">
                    <FileSignature size={14} className="text-indigo-300" />
                    <span className="font-medium">{stats.signed} signed</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <Card className="p-5 bg-gradient-to-br from-white to-indigo-50/50 border border-indigo-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Documents</p>
              <p className="text-3xl font-bold text-slate-900">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <FolderOpen size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-slate-500">
            +{stats.total} this month
          </div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-white to-emerald-50/50 border border-emerald-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Signed</p>
              <p className="text-3xl font-bold text-emerald-700">{stats.signed}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <CheckCircle size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-emerald-600">
            Ready to execute
          </div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-white to-amber-50/50 border border-amber-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">In Review</p>
              <p className="text-3xl font-bold text-amber-700">{stats.inReview}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <AlertCircle size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-amber-600">
            Awaiting review
          </div>
        </Card>

        <Card className="p-5 bg-gradient-to-br from-white to-blue-50/50 border border-blue-100/50 shadow-xl hover:shadow-2xl transition">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-600 mb-1">Draft</p>
              <p className="text-3xl font-bold text-blue-700">{stats.draft}</p>
            </div>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
              <Clock size={24} className="text-white" />
            </div>
          </div>
          <div className="mt-3 text-xs text-blue-600">
            In progress
          </div>
        </Card>
      </div>

      {/* Search & Filters Bar */}
      <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-white/60 p-5 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          
          {/* Search */}
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-slate-50/80 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-100/80 rounded-xl p-1">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  statusFilter === 'all'
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('draft')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  statusFilter === 'draft'
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                Draft
              </button>
              <button
                onClick={() => setStatusFilter('in-review')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  statusFilter === 'in-review'
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                In Review
              </button>
              <button
                onClick={() => setStatusFilter('signed')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  statusFilter === 'signed'
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                Signed
              </button>
            </div>

            <div className="flex items-center gap-1 bg-slate-100/80 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'grid'
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                <Grid size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition ${
                  viewMode === 'list'
                    ? 'bg-white text-indigo-700 shadow-md'
                    : 'text-slate-600 hover:bg-white/50'
                }`}
              >
                <List size={18} />
              </button>
            </div>

            <button
              onClick={() => setShowUploadModal(true)}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition shadow-lg flex items-center gap-2 font-medium"
            >
              <Upload size={18} />
              Upload
            </button>
          </div>
        </div>
      </div>

      {/* Quick Access Categories */}
      <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium whitespace-nowrap">
          All Documents
        </button>
        <button className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-medium whitespace-nowrap border border-slate-200 transition">
          Recent
        </button>
        <button className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-medium whitespace-nowrap border border-slate-200 transition">
          Shared with me
        </button>
        <button className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-medium whitespace-nowrap border border-slate-200 transition">
          Starred
        </button>
        <button className="px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-medium whitespace-nowrap border border-slate-200 transition">
          Archived
        </button>
      </div>

      {/* Documents Grid/List */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
            <FolderOpen size={20} className="text-indigo-600" />
            All Documents
            <span className="text-sm font-normal text-slate-500 ml-2">
              ({filteredDocuments.length} items)
            </span>
          </h2>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
            Sort by: Date Modified
            <ChevronDown size={14} />
          </button>
        </div>

        {filteredDocuments.length === 0 ? (
          <div className="bg-white/90 backdrop-blur rounded-2xl p-12 text-center border border-slate-200">
            <div className="w-20 h-20 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <FolderOpen size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No documents found</h3>
            <p className="text-slate-500 mb-6">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => setShowUploadModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition shadow-lg font-medium inline-flex items-center gap-2"
            >
              <Upload size={18} />
              Upload your first document
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredDocuments.map((doc) => (
              <DocumentCard
                key={doc.id}
                document={doc}
                onView={handleViewDocument}
                onSign={handleSignDocument}
                onDelete={handleDeleteDocument}
                onDownload={handleDownloadDocument}
                onStar={() => toggleStar(doc.id)}
                isStarred={starredDocs.includes(doc.id)}
                viewMode="grid"
              />
            ))}
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Size</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Modified</th>
                    <th className="px-6 py-4 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredDocuments.map((doc) => (
                    <tr key={doc.id} className="hover:bg-indigo-50/30 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <button onClick={() => toggleStar(doc.id)} className="text-slate-400 hover:text-amber-500">
                            {starredDocs.includes(doc.id) ? <Star size={16} className="text-amber-500 fill-amber-500" /> : <StarOff size={16} />}
                          </button>
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            doc.type === 'pdf' ? 'bg-red-100' :
                            doc.type === 'docx' ? 'bg-blue-100' :
                            doc.type === 'xlsx' ? 'bg-emerald-100' : 'bg-slate-100'
                          }`}>
                            <FileText size={20} className={
                              doc.type === 'pdf' ? 'text-red-600' :
                              doc.type === 'docx' ? 'text-blue-600' :
                              doc.type === 'xlsx' ? 'text-emerald-600' : 'text-slate-600'
                            } />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{doc.name}</p>
                            <p className="text-xs text-slate-500 mt-0.5">Uploaded by {doc.uploadedBy}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5">
                          {getStatusIcon(doc.status)}
                          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                            doc.status === 'signed' ? 'bg-emerald-100 text-emerald-800' :
                            doc.status === 'in-review' ? 'bg-amber-100 text-amber-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{doc.size}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{doc.lastModified}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleViewDocument(doc)}
                            className="p-2 hover:bg-indigo-100 rounded-lg transition text-indigo-600"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => handleDownloadDocument(doc.id)}
                            className="p-2 hover:bg-emerald-100 rounded-lg transition text-emerald-600"
                          >
                            <Download size={16} />
                          </button>
                          {doc.status !== 'signed' && (
                            <button
                              onClick={() => handleSignDocument(doc)}
                              className="p-2 hover:bg-amber-100 rounded-lg transition text-amber-600"
                            >
                              <Pen size={16} />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteDocument(doc.id)}
                            className="p-2 hover:bg-red-100 rounded-lg transition text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
            <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <Upload size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Upload Documents</h2>
                    <p className="text-sm text-indigo-100 mt-0.5">Drag & drop or click to select</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="w-8 h-8 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/30 transition"
                >
                  <X size={18} className="text-white" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <DocumentUpload
                onFileSelect={handleFileSelect}
                onUpload={handleUpload}
              />
            </div>
          </div>
        </div>
      )}

      {/* Signature Modal */}
      {showSignaturePad && selectedDocument && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
            <div className="relative bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <FileSignature size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Sign Document</h2>
                    <p className="text-sm text-amber-100 mt-0.5">{selectedDocument.name}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowSignaturePad(false);
                    setSelectedDocument(null);
                  }}
                  className="w-8 h-8 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/30 transition"
                >
                  <X size={18} className="text-white" />
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <SignaturePad
                signerName="Your Name"
                onSave={handleSignatureComplete}
                onCancel={() => {
                  setShowSignaturePad(false);
                  setSelectedDocument(null);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreviewModal && selectedDocument && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <div className="flex items-start justify-between relative">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <FileText size={24} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">{selectedDocument.name}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        selectedDocument.status === 'signed' ? 'bg-emerald-500/30 text-emerald-100' :
                        selectedDocument.status === 'in-review' ? 'bg-amber-500/30 text-amber-100' :
                        'bg-blue-500/30 text-blue-100'
                      }`}>
                        {selectedDocument.status.charAt(0).toUpperCase() + selectedDocument.status.slice(1)}
                      </span>
                      <span className="text-xs text-indigo-200">{selectedDocument.size}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowPreviewModal(false);
                    setSelectedDocument(null);
                  }}
                  className="w-8 h-8 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center hover:bg-white/30 transition"
                >
                  <X size={18} className="text-white" />
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 100px)' }}>
              <div className="bg-slate-50 rounded-xl p-8 border border-slate-200">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className={`w-24 h-24 rounded-2xl flex items-center justify-center mb-4 ${
                    selectedDocument.type === 'pdf' ? 'bg-red-100' :
                    selectedDocument.type === 'docx' ? 'bg-blue-100' :
                    selectedDocument.type === 'xlsx' ? 'bg-emerald-100' : 'bg-slate-100'
                  }`}>
                    <FileText size={48} className={
                      selectedDocument.type === 'pdf' ? 'text-red-600' :
                      selectedDocument.type === 'docx' ? 'text-blue-600' :
                      selectedDocument.type === 'xlsx' ? 'text-emerald-600' : 'text-slate-600'
                    } />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{selectedDocument.name}</h3>
                  <p className="text-sm text-slate-600 mb-4">Uploaded {selectedDocument.lastModified}</p>
                  
                  {selectedDocument.signatories && selectedDocument.signatories.length > 0 && (
                    <div className="w-full max-w-md mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
                      <p className="text-sm font-semibold text-emerald-800 mb-3 flex items-center gap-2">
                        <CheckCircle size={16} />
                        Signed by:
                      </p>
                      <div className="space-y-2">
                        {selectedDocument.signatories.map((sig, idx) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span className="font-medium text-emerald-700">{sig.signerName}</span>
                            <span className="text-emerald-600">
                              {new Date(sig.signedAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 mt-8">
                    <button
                      onClick={() => handleDownloadDocument(selectedDocument.id)}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition shadow-lg flex items-center gap-2"
                    >
                      <Download size={18} />
                      Download
                    </button>
                    {selectedDocument.status !== 'signed' && (
                      <button
                        onClick={() => {
                          setShowPreviewModal(false);
                          handleSignDocument(selectedDocument);
                        }}
                        className="px-6 py-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition shadow-lg flex items-center gap-2"
                      >
                        <Pen size={18} />
                        Sign Document
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setShowPreviewModal(false);
                        setSelectedDocument(null);
                      }}
                      className="px-6 py-3 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300 transition"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
        .bg-grid-white {
          background-image: url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='16' height='16' fill='none'/%3E%3Cpath d='M0 0H16V16H0V0Z' fill='white' fill-opacity='0.05'/%3E%3C/svg%3E");
        }
        .bg-grid-16 {
          background-size: 16px 16px;
        }
      `}</style>
    </div>
  );
};