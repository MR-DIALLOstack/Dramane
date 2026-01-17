import { useState } from 'react';
import {
  MdAssignment,
  MdAdd,
  MdEdit,
  MdDelete,
  MdClose,
  MdVisibility,
  MdCheckCircle,
  MdPending,
  MdSchedule,
  MdTrendingUp,
  MdSearch,
  MdPeople,
  MdAssignmentTurnedIn,
  MdGrade,
  MdPublish,
  MdTimer,
  MdCheck,
  MdClear,
} from 'react-icons/md';
import './ExamManagement.css';

interface Submission {
  id: number;
  studentName: string;
  submittedDate: string;
  score: number | null;
  status: 'pending' | 'graded';
}

interface Exam {
  id: number;
  title: string;
  course: string;
  type: 'Théorique' | 'Pratique' | 'Mixte';
  duration: string;
  totalQuestions: number;
  passingScore: number;
  scheduledDate: string;
  status: 'draft' | 'published' | 'completed';
  totalSubmissions: number;
  gradedSubmissions: number;
  averageScore: number;
  passRate: number;
  createdDate: string;
  submissions: Submission[];
}

const ExamManagement = () => {
  const [exams, setExams] = useState<Exam[]>([
    {
      id: 1,
      title: 'Examen Final - Code de la Route',
      course: 'Code de la Route - Niveau 1',
      type: 'Théorique',
      duration: '1h30',
      totalQuestions: 40,
      passingScore: 70,
      scheduledDate: '2024-03-15',
      status: 'completed',
      totalSubmissions: 42,
      gradedSubmissions: 42,
      averageScore: 78,
      passRate: 85,
      createdDate: '2024-02-20',
      submissions: [
        { id: 1, studentName: 'Alice Martin', submittedDate: '2024-03-15 10:30', score: 85, status: 'graded' },
        { id: 2, studentName: 'Bob Durant', submittedDate: '2024-03-15 10:32', score: 72, status: 'graded' },
        { id: 3, studentName: 'Claire Dubois', submittedDate: '2024-03-15 10:35', score: 68, status: 'graded' },
      ],
    },
    {
      id: 2,
      title: 'Évaluation Pratique - Conduite Urbaine',
      course: 'Conduite Pratique - Initiation',
      type: 'Pratique',
      duration: '45min',
      totalQuestions: 15,
      passingScore: 75,
      scheduledDate: '2024-03-20',
      status: 'published',
      totalSubmissions: 28,
      gradedSubmissions: 15,
      averageScore: 82,
      passRate: 0,
      createdDate: '2024-03-01',
      submissions: [
        { id: 1, studentName: 'David Martin', submittedDate: '2024-03-20 09:00', score: 88, status: 'graded' },
        { id: 2, studentName: 'Emma Laurent', submittedDate: '2024-03-20 09:50', score: null, status: 'pending' },
        { id: 3, studentName: 'Felix Bernard', submittedDate: '2024-03-20 10:45', score: null, status: 'pending' },
      ],
    },
    {
      id: 3,
      title: 'Test Intermédiaire - Signalisation',
      course: 'Code de la Route - Niveau 2',
      type: 'Théorique',
      duration: '1h',
      totalQuestions: 30,
      passingScore: 70,
      scheduledDate: '2024-03-25',
      status: 'published',
      totalSubmissions: 0,
      gradedSubmissions: 0,
      averageScore: 0,
      passRate: 0,
      createdDate: '2024-03-10',
      submissions: [],
    },
    {
      id: 4,
      title: 'Examen Final - Conduite Défensive',
      course: 'Conduite Défensive',
      type: 'Mixte',
      duration: '2h',
      totalQuestions: 50,
      passingScore: 80,
      scheduledDate: '2024-04-01',
      status: 'draft',
      totalSubmissions: 0,
      gradedSubmissions: 0,
      averageScore: 0,
      passRate: 0,
      createdDate: '2024-03-12',
      submissions: [],
    },
  ]);

  const [showExamModal, setShowExamModal] = useState(false);
  const [showSubmissionsModal, setShowSubmissionsModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [selectedExam, setSelectedExam] = useState<Exam | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'published' | 'completed'>('all');
  const [filterType, setFilterType] = useState<'all' | 'Théorique' | 'Pratique' | 'Mixte'>('all');

  const [examFormData, setExamFormData] = useState({
    title: '',
    course: '',
    type: 'Théorique' as 'Théorique' | 'Pratique' | 'Mixte',
    duration: '',
    totalQuestions: 0,
    passingScore: 70,
    scheduledDate: '',
    status: 'draft' as 'draft' | 'published' | 'completed',
  });

  const stats = [
    {
      icon: MdAssignment,
      label: 'Total Examens',
      value: exams.length,
      color: '#f59e0b',
    },
    {
      icon: MdAssignmentTurnedIn,
      label: 'Soumissions Totales',
      value: exams.reduce((sum, exam) => sum + exam.totalSubmissions, 0),
      color: '#3b82f6',
    },
    {
      icon: MdGrade,
      label: 'En Attente de Notation',
      value: exams.reduce((sum, exam) => sum + (exam.totalSubmissions - exam.gradedSubmissions), 0),
      color: '#ef4444',
    },
    {
      icon: MdTrendingUp,
      label: 'Taux Moyen de Réussite',
      value: `${Math.round(exams.filter(e => e.status === 'completed').reduce((sum, exam) => sum + exam.passRate, 0) / exams.filter(e => e.status === 'completed').length || 0)}%`,
      color: '#10b981',
    },
  ];

  const filteredExams = exams.filter((exam) => {
    const matchesSearch =
      exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || exam.status === filterStatus;
    const matchesType = filterType === 'all' || exam.type === filterType;

    return matchesSearch && matchesStatus && matchesType;
  });

  const handleAddExam = () => {
    setExamFormData({
      title: '',
      course: '',
      type: 'Théorique',
      duration: '',
      totalQuestions: 0,
      passingScore: 70,
      scheduledDate: '',
      status: 'draft',
    });
    setSelectedExam(null);
    setShowExamModal(true);
  };

  const handleEditExam = (exam: Exam) => {
    setExamFormData({
      title: exam.title,
      course: exam.course,
      type: exam.type,
      duration: exam.duration,
      totalQuestions: exam.totalQuestions,
      passingScore: exam.passingScore,
      scheduledDate: exam.scheduledDate,
      status: exam.status,
    });
    setSelectedExam(exam);
    setShowExamModal(true);
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedExam) {
      setExams(
        exams.map((ex) =>
          ex.id === selectedExam.id
            ? { ...ex, ...examFormData }
            : ex
        )
      );
    } else {
      const newExam: Exam = {
        id: Math.max(...exams.map((ex) => ex.id)) + 1,
        ...examFormData,
        totalSubmissions: 0,
        gradedSubmissions: 0,
        averageScore: 0,
        passRate: 0,
        submissions: [],
        createdDate: new Date().toISOString().split('T')[0],
      };
      setExams([...exams, newExam]);
    }
    setShowExamModal(false);
  };

  const handleDeleteExam = (examId: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet examen ?')) {
      setExams(exams.filter((ex) => ex.id !== examId));
    }
  };

  const handleViewSubmissions = (exam: Exam) => {
    setSelectedExam(exam);
    setShowSubmissionsModal(true);
  };

  const handleViewStats = (exam: Exam) => {
    setSelectedExam(exam);
    setShowStatsModal(true);
  };

  const handlePublishExam = (examId: number) => {
    setExams(
      exams.map((ex) =>
        ex.id === examId && ex.status === 'draft'
          ? { ...ex, status: 'published' }
          : ex
      )
    );
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'published':
        return 'badge-published';
      case 'draft':
        return 'badge-draft';
      case 'completed':
        return 'badge-completed';
      default:
        return '';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'published':
        return 'Publié';
      case 'draft':
        return 'Brouillon';
      case 'completed':
        return 'Terminé';
      default:
        return status;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'published':
        return <MdSchedule />;
      case 'draft':
        return <MdPending />;
      case 'completed':
        return <MdCheckCircle />;
      default:
        return null;
    }
  };

  return (
    <div className="exam-management">
      {/* Header */}
      <div className="page-header">
        <div className="header-left">
          <h1>Gestion des Examens</h1>
          <p>Créez et gérez les examens de votre école de conduite</p>
        </div>
        <button className="btn-primary" onClick={handleAddExam}>
          <MdAdd /> Nouvel Examen
        </button>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.color }}>
              <stat.icon />
            </div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="search-box">
          <MdSearch />
          <input
            type="text"
            placeholder="Rechercher un examen ou cours..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as any)}>
          <option value="all">Tous les statuts</option>
          <option value="draft">Brouillon</option>
          <option value="published">Publié</option>
          <option value="completed">Terminé</option>
        </select>
        <select value={filterType} onChange={(e) => setFilterType(e.target.value as any)}>
          <option value="all">Tous les types</option>
          <option value="Théorique">Théorique</option>
          <option value="Pratique">Pratique</option>
          <option value="Mixte">Mixte</option>
        </select>
      </div>

      {/* Exams Grid */}
      <div className="exams-grid">
        {filteredExams.map((exam) => (
          <div key={exam.id} className="exam-card">
            <div className="exam-card-header">
              <div className="exam-type-badge">{exam.type}</div>
              <span className={`badge ${getStatusBadgeClass(exam.status)}`}>
                {getStatusIcon(exam.status)}
                {getStatusLabel(exam.status)}
              </span>
            </div>

            <h3 className="exam-title">{exam.title}</h3>
            <p className="exam-course">{exam.course}</p>

            <div className="exam-details">
              <div className="exam-detail-item">
                <MdTimer />
                <span>{exam.duration}</span>
              </div>
              <div className="exam-detail-item">
                <MdAssignment />
                <span>{exam.totalQuestions} questions</span>
              </div>
              <div className="exam-detail-item">
                <MdCheckCircle />
                <span>{exam.passingScore}% requis</span>
              </div>
            </div>

            <div className="exam-scheduled">
              <strong>Programmé:</strong> {new Date(exam.scheduledDate).toLocaleDateString('fr-FR')}
            </div>

            {exam.totalSubmissions > 0 && (
              <div className="exam-progress">
                <div className="progress-info">
                  <span>Soumissions notées</span>
                  <span>{exam.gradedSubmissions} / {exam.totalSubmissions}</span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${(exam.gradedSubmissions / exam.totalSubmissions) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {exam.status === 'completed' && (
              <div className="exam-results">
                <div className="result-item">
                  <span>Score moyen</span>
                  <span className="result-value">{exam.averageScore}%</span>
                </div>
                <div className="result-item">
                  <span>Taux de réussite</span>
                  <span className="result-value success">{exam.passRate}%</span>
                </div>
              </div>
            )}

            <div className="exam-card-footer">
              {exam.totalSubmissions > 0 && (
                <button
                  className="btn-icon"
                  onClick={() => handleViewSubmissions(exam)}
                  title="Voir soumissions"
                >
                  <MdPeople />
                </button>
              )}
              {exam.status === 'completed' && (
                <button
                  className="btn-icon"
                  onClick={() => handleViewStats(exam)}
                  title="Voir statistiques"
                >
                  <MdTrendingUp />
                </button>
              )}
              {exam.status === 'draft' && (
                <button
                  className="btn-icon btn-success"
                  onClick={() => handlePublishExam(exam.id)}
                  title="Publier"
                >
                  <MdPublish />
                </button>
              )}
              <button
                className="btn-icon"
                onClick={() => handleEditExam(exam)}
                title="Modifier"
              >
                <MdEdit />
              </button>
              <button
                className="btn-icon btn-danger"
                onClick={() => handleDeleteExam(exam.id)}
                title="Supprimer"
              >
                <MdDelete />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <div className="no-data">
          <MdAssignment />
          <p>Aucun examen trouvé</p>
        </div>
      )}

      {/* Exam Modal (Add/Edit) */}
      {showExamModal && (
        <div className="modal-overlay" onClick={() => setShowExamModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedExam ? 'Modifier l\'examen' : 'Nouvel examen'}</h2>
              <button className="btn-close" onClick={() => setShowExamModal(false)}>
                <MdClose />
              </button>
            </div>

            <form onSubmit={handleSaveExam}>
              <div className="form-group">
                <label>Titre de l'examen</label>
                <input
                  type="text"
                  value={examFormData.title}
                  onChange={(e) =>
                    setExamFormData({ ...examFormData, title: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Cours associé</label>
                <input
                  type="text"
                  value={examFormData.course}
                  onChange={(e) =>
                    setExamFormData({ ...examFormData, course: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Type d'examen</label>
                  <select
                    value={examFormData.type}
                    onChange={(e) =>
                      setExamFormData({
                        ...examFormData,
                        type: e.target.value as any,
                      })
                    }
                  >
                    <option value="Théorique">Théorique</option>
                    <option value="Pratique">Pratique</option>
                    <option value="Mixte">Mixte</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Durée</label>
                  <input
                    type="text"
                    placeholder="Ex: 1h30"
                    value={examFormData.duration}
                    onChange={(e) =>
                      setExamFormData({ ...examFormData, duration: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Nombre de questions</label>
                  <input
                    type="number"
                    value={examFormData.totalQuestions}
                    onChange={(e) =>
                      setExamFormData({ ...examFormData, totalQuestions: parseInt(e.target.value) })
                    }
                    required
                    min="1"
                  />
                </div>

                <div className="form-group">
                  <label>Score de passage (%)</label>
                  <input
                    type="number"
                    value={examFormData.passingScore}
                    onChange={(e) =>
                      setExamFormData({ ...examFormData, passingScore: parseInt(e.target.value) })
                    }
                    required
                    min="0"
                    max="100"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date programmée</label>
                  <input
                    type="date"
                    value={examFormData.scheduledDate}
                    onChange={(e) =>
                      setExamFormData({ ...examFormData, scheduledDate: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Statut</label>
                  <select
                    value={examFormData.status}
                    onChange={(e) =>
                      setExamFormData({ ...examFormData, status: e.target.value as any })
                    }
                  >
                    <option value="draft">Brouillon</option>
                    <option value="published">Publié</option>
                    <option value="completed">Terminé</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowExamModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn-primary">
                  {selectedExam ? 'Enregistrer' : 'Créer l\'examen'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Submissions Modal */}
      {showSubmissionsModal && selectedExam && (
        <div className="modal-overlay" onClick={() => setShowSubmissionsModal(false)}>
          <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Soumissions - {selectedExam.title}</h2>
              <button className="btn-close" onClick={() => setShowSubmissionsModal(false)}>
                <MdClose />
              </button>
            </div>

            <div className="submissions-content">
              <div className="submissions-summary">
                <p>Total: <strong>{selectedExam.totalSubmissions}</strong> soumissions</p>
                <p>Notées: <strong>{selectedExam.gradedSubmissions}</strong></p>
                <p>En attente: <strong>{selectedExam.totalSubmissions - selectedExam.gradedSubmissions}</strong></p>
              </div>

              <div className="submissions-table-container">
                <table className="submissions-table">
                  <thead>
                    <tr>
                      <th>Étudiant</th>
                      <th>Date de soumission</th>
                      <th>Score</th>
                      <th>Statut</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedExam.submissions.map((submission) => (
                      <tr key={submission.id}>
                        <td>{submission.studentName}</td>
                        <td>{submission.submittedDate}</td>
                        <td>
                          {submission.score !== null ? (
                            <span className={submission.score >= selectedExam.passingScore ? 'score-pass' : 'score-fail'}>
                              {submission.score}%
                            </span>
                          ) : (
                            '-'
                          )}
                        </td>
                        <td>
                          <span className={`badge ${submission.status === 'graded' ? 'badge-success' : 'badge-warning'}`}>
                            {submission.status === 'graded' ? 'Noté' : 'En attente'}
                          </span>
                        </td>
                        <td>
                          <button className="btn-icon" title="Voir détails">
                            <MdVisibility />
                          </button>
                          {submission.status === 'pending' && (
                            <button className="btn-icon btn-success" title="Noter">
                              <MdGrade />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {selectedExam.submissions.length === 0 && (
                  <div className="no-submissions">
                    <p>Aucune soumission pour le moment</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Statistics Modal */}
      {showStatsModal && selectedExam && (
        <div className="modal-overlay" onClick={() => setShowStatsModal(false)}>
          <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Statistiques - {selectedExam.title}</h2>
              <button className="btn-close" onClick={() => setShowStatsModal(false)}>
                <MdClose />
              </button>
            </div>

            <div className="stats-content">
              <div className="stats-overview">
                <div className="stat-overview-item">
                  <div className="stat-overview-value">{selectedExam.totalSubmissions}</div>
                  <div className="stat-overview-label">Total Soumissions</div>
                </div>
                <div className="stat-overview-item">
                  <div className="stat-overview-value">{selectedExam.averageScore}%</div>
                  <div className="stat-overview-label">Score Moyen</div>
                </div>
                <div className="stat-overview-item success">
                  <div className="stat-overview-value">{selectedExam.passRate}%</div>
                  <div className="stat-overview-label">Taux de Réussite</div>
                </div>
                <div className="stat-overview-item">
                  <div className="stat-overview-value">{Math.round((100 - selectedExam.passRate))}%</div>
                  <div className="stat-overview-label">Taux d'Échec</div>
                </div>
              </div>

              <div className="stats-details">
                <h3>Distribution des scores</h3>
                <div className="score-distribution">
                  <div className="score-range">
                    <span>0-49%</span>
                    <div className="score-bar">
                      <div className="score-bar-fill fail" style={{ width: '15%' }}></div>
                    </div>
                    <span>15%</span>
                  </div>
                  <div className="score-range">
                    <span>50-69%</span>
                    <div className="score-bar">
                      <div className="score-bar-fill warning" style={{ width: '20%' }}></div>
                    </div>
                    <span>20%</span>
                  </div>
                  <div className="score-range">
                    <span>70-84%</span>
                    <div className="score-bar">
                      <div className="score-bar-fill good" style={{ width: '40%' }}></div>
                    </div>
                    <span>40%</span>
                  </div>
                  <div className="score-range">
                    <span>85-100%</span>
                    <div className="score-bar">
                      <div className="score-bar-fill excellent" style={{ width: '25%' }}></div>
                    </div>
                    <span>25%</span>
                  </div>
                </div>

                <div className="stats-info-box">
                  <h4>Analyse de performance</h4>
                  <p>
                    Cet examen a été complété par <strong>{selectedExam.totalSubmissions}</strong> étudiants
                    avec un taux de réussite de <strong>{selectedExam.passRate}%</strong>.
                  </p>
                  <p>
                    Le score moyen de <strong>{selectedExam.averageScore}%</strong> indique un niveau de
                    compréhension {selectedExam.averageScore >= 80 ? 'excellent' : selectedExam.averageScore >= 70 ? 'bon' : 'à améliorer'}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamManagement;
