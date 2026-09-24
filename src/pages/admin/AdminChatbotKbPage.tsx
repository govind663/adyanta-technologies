import React, { useState, useEffect } from 'react';
import {
  Bot,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Search,
} from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { storageService } from '@/services/storageService';
import { ChatbotKnowledgeItem } from '@/types/adyanta';
import { toast } from 'sonner';

export const AdminChatbotKbPage: React.FC = () => {
  const [kbList, setKbList] = useState<ChatbotKnowledgeItem[]>([]);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({
    topic: '',
    keywords: '',
    answer: '',
  });

  useEffect(() => {
    setKbList(storageService.getChatbotKnowledge());
  }, []);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.topic || !newItem.answer) {
      toast.error('Please enter topic and grounded answer.');
      return;
    }

    const created: ChatbotKnowledgeItem = {
      id: `kb-${Date.now()}`,
      category: 'General',
      topic: newItem.topic,
      keywords: newItem.keywords.split(',').map((k) => k.trim()).filter(Boolean),
      answer: newItem.answer,
      verified: true,
    };

    storageService.addChatbotKnowledgeItem(created);
    setKbList(storageService.getChatbotKnowledge());
    setShowAddModal(false);
    setNewItem({ topic: '', keywords: '', answer: '' });
    toast.success('Grounded knowledge item published.');
  };

  const handleDeleteItem = (id: string) => {
    storageService.deleteChatbotKnowledgeItem(id);
    setKbList(storageService.getChatbotKnowledge());
    toast.success('Knowledge item removed.');
  };

  const filteredKb = kbList.filter(
    (item) =>
      item.topic.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase()) ||
      item.keywords.some((k) => k.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              AI Chatbot Knowledge Base & Grounding Guardrails
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              The on-site AI assistant references strictly these verified entries to answer questions without hallucination.
            </p>
          </div>

          <Button
            onClick={() => setShowAddModal(true)}
            size="sm"
            className="bg-primary text-primary-foreground text-xs"
          >
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Add Verified Entry
          </Button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-card border border-border rounded-xl flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <Input
              placeholder="Search grounding topics or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-9 text-xs"
            />
          </div>
          <span className="text-xs text-muted-foreground">
            {filteredKb.length} verified rules active
          </span>
        </div>

        {/* Knowledge Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredKb.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-xl border border-border bg-card space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display font-bold text-sm text-foreground">
                    {item.topic}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Grounded
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {item.keywords.map((k) => (
                    <span
                      key={k}
                      className="text-[10px] px-2 py-0.5 rounded bg-muted text-foreground/80 font-mono"
                    >
                      #{k}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed pt-1">
                  {item.answer}
                </p>
              </div>

              <div className="pt-3 border-t border-border/50 flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDeleteItem(item.id)}
                  className="h-7 text-xs text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-3.5 h-3.5 mr-1" />
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Knowledge Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-xl p-6 max-w-lg w-full space-y-4 shadow-xl">
              <h3 className="font-display text-lg font-bold text-foreground">
                Add Verified Grounding Fact
              </h3>
              <form onSubmit={handleAddItem} className="space-y-3 text-xs">
                <div>
                  <label className="block font-medium text-foreground mb-1">Topic Title *</label>
                  <Input
                    placeholder="e.g. Turnaround Times for Municipal Portals"
                    value={newItem.topic}
                    onChange={(e) => setNewItem({ ...newItem, topic: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-foreground mb-1">Trigger Keywords (comma-separated)</label>
                  <Input
                    placeholder="e.g. timeline, turnaround, how long, delivery schedule"
                    value={newItem.keywords}
                    onChange={(e) => setNewItem({ ...newItem, keywords: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block font-medium text-foreground mb-1">Grounded Factual Answer *</label>
                  <Textarea
                    rows={4}
                    placeholder="State exact facts. The chatbot will quote or summarize this verbatim..."
                    value={newItem.answer}
                    onChange={(e) => setNewItem({ ...newItem, answer: e.target.value })}
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-primary text-primary-foreground">
                    Publish to AI Engine
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};
