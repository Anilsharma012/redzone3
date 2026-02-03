import { useState } from 'react';
import { Plus, Edit2, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import {
  getContactCards,
  addContactCard,
  updateContactCard,
  deleteContactCard,
  getFAQs,
  addFAQ,
  updateFAQ,
  deleteFAQ,
  type ContactCard,
  type FAQ,
} from '@/lib/store';

export default function ContactManagement() {
  const [contactCards, setContactCards] = useState(getContactCards());
  const [faqs, setFAQs] = useState(getFAQs());
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  // Contact Card Form
  const [showCardForm, setShowCardForm] = useState(false);
  const [editingCard, setEditingCard] = useState<ContactCard | null>(null);
  const [cardForm, setCardForm] = useState({
    icon: 'mail' as const,
    title: '',
    content: '',
    href: '',
  });

  // FAQ Form
  const [showFAQForm, setShowFAQForm] = useState(false);
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);
  const [faqForm, setFaqForm] = useState({
    question: '',
    answer: '',
  });

  // Handle Contact Card Submit
  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardForm.title || !cardForm.content) {
      toast.error('Please fill all fields');
      return;
    }

    if (editingCard) {
      const updated = updateContactCard(editingCard.id, cardForm);
      if (updated) {
        setContactCards(getContactCards());
        toast.success('Contact card updated');
      }
    } else {
      addContactCard(cardForm);
      setContactCards(getContactCards());
      toast.success('Contact card added');
    }

    setShowCardForm(false);
    setEditingCard(null);
    setCardForm({ icon: 'mail', title: '', content: '', href: '' });
  };

  // Handle FAQ Submit
  const handleFAQSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqForm.question || !faqForm.answer) {
      toast.error('Please fill all fields');
      return;
    }

    if (editingFAQ) {
      const updated = updateFAQ(editingFAQ.id, faqForm);
      if (updated) {
        setFAQs(getFAQs());
        toast.success('FAQ updated');
      }
    } else {
      addFAQ(faqForm);
      setFAQs(getFAQs());
      toast.success('FAQ added');
    }

    setShowFAQForm(false);
    setEditingFAQ(null);
    setFaqForm({ question: '', answer: '' });
  };

  // Edit Card
  const handleEditCard = (card: ContactCard) => {
    setEditingCard(card);
    setCardForm(card);
    setShowCardForm(true);
  };

  // Delete Card
  const handleDeleteCard = (id: string) => {
    deleteContactCard(id);
    setContactCards(getContactCards());
    toast.success('Contact card deleted');
  };

  // Edit FAQ
  const handleEditFAQ = (faq: FAQ) => {
    setEditingFAQ(faq);
    setFaqForm(faq);
    setShowFAQForm(true);
  };

  // Delete FAQ
  const handleDeleteFAQ = (id: string) => {
    deleteFAQ(id);
    setFAQs(getFAQs());
    toast.success('FAQ deleted');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Contact Management</h1>
        <p className="text-muted-foreground mt-2">Manage contact cards and FAQs displayed on the contact page</p>
      </div>

      {/* Contact Cards Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">Contact Cards</h2>
          <Button onClick={() => setShowCardForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Card
          </Button>
        </div>

        {/* Contact Card Form */}
        {showCardForm && (
          <div className="bg-secondary rounded-lg p-6 mb-6 border border-border">
            <form onSubmit={handleCardSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="icon" className="text-sm">Icon Type</Label>
                  <select
                    id="icon"
                    value={cardForm.icon}
                    onChange={(e) => setCardForm({ ...cardForm, icon: e.target.value as any })}
                    className="w-full h-10 px-3 bg-background border border-border rounded-md text-sm"
                  >
                    <option value="mail">Mail</option>
                    <option value="phone">Phone</option>
                    <option value="map">Map</option>
                    <option value="clock">Clock</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="title" className="text-sm">Title</Label>
                  <Input
                    id="title"
                    value={cardForm.title}
                    onChange={(e) => setCardForm({ ...cardForm, title: e.target.value })}
                    placeholder="e.g., Email Us"
                    className="bg-background border-border"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="content" className="text-sm">Content</Label>
                <Input
                  id="content"
                  value={cardForm.content}
                  onChange={(e) => setCardForm({ ...cardForm, content: e.target.value })}
                  placeholder="e.g., info@hugelabz.com"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="href" className="text-sm">Link</Label>
                <Input
                  id="href"
                  value={cardForm.href}
                  onChange={(e) => setCardForm({ ...cardForm, href: e.target.value })}
                  placeholder="e.g., mailto:info@hugelabz.com"
                  className="bg-background border-border"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" variant="hero" size="sm">
                  {editingCard ? 'Update' : 'Add'} Card
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowCardForm(false);
                    setEditingCard(null);
                    setCardForm({ icon: 'mail', title: '', content: '', href: '' });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Contact Cards List */}
        <div className="space-y-3">
          {contactCards.map((card) => (
            <div key={card.id} className="flex items-center justify-between bg-secondary rounded-lg p-4 border border-border">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{card.title}</h3>
                <p className="text-sm text-muted-foreground">{card.content}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditCard(card)}
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleDeleteCard(card.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQs Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
          <Button onClick={() => setShowFAQForm(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add FAQ
          </Button>
        </div>

        {/* FAQ Form */}
        {showFAQForm && (
          <div className="bg-secondary rounded-lg p-6 mb-6 border border-border">
            <form onSubmit={handleFAQSubmit} className="space-y-4">
              <div>
                <Label htmlFor="question" className="text-sm">Question</Label>
                <Input
                  id="question"
                  value={faqForm.question}
                  onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                  placeholder="e.g., What payment methods do you accept?"
                  className="bg-background border-border"
                />
              </div>

              <div>
                <Label htmlFor="answer" className="text-sm">Answer</Label>
                <Textarea
                  id="answer"
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  placeholder="e.g., We accept all major credit cards..."
                  rows={4}
                  className="bg-background border-border resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" variant="hero" size="sm">
                  {editingFAQ ? 'Update' : 'Add'} FAQ
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowFAQForm(false);
                    setEditingFAQ(null);
                    setFaqForm({ question: '', answer: '' });
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* FAQs List */}
        <div className="space-y-2">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-border rounded-lg overflow-hidden bg-secondary"
            >
              <button
                onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-background/50 transition-colors"
              >
                <h3 className="font-semibold text-foreground text-left">{faq.question}</h3>
                {expandedFAQ === faq.id ? (
                  <ChevronUp className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-5 w-5 flex-shrink-0 text-muted-foreground" />
                )}
              </button>

              {expandedFAQ === faq.id && (
                <div className="px-4 pb-4 pt-2 border-t border-border">
                  <p className="text-muted-foreground mb-4">{faq.answer}</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditFAQ(faq)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDeleteFAQ(faq.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
