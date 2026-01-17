import { useState } from 'react';
import {
  MdSchool,
  MdAdd,
  MdEdit,
  MdDelete,
  MdClose,
  MdVisibility,
  MdPeople,
  MdBook,
  MdTrendingUp,
  MdCheckCircle,
  MdPlayArrow,
  MdPause,
  MdSearch,
  MdChevronRight,
  MdChevronLeft,
  MdPersonAdd,
} from 'react-icons/md';
import './CourseManagement.css';

interface Chapter {
  id: number;
  title: string;
  duration: string;
  completed: boolean;
}

interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  status: 'active' | 'draft' | 'archived';
  enrolledStudents: number;
  totalChapters: number;
  completionRate: number;
  chapters: Chapter[];
  category: string;
  createdDate: string;
}

const CourseManagement = () => {
  const [courses, setCourses] = useState<Course[]>([
    {
      id: 1,
      title: 'Code de la Route - Niveau 1',
      description: 'Introduction complète au code de la route pour débutants',
      instructor: 'Jean Dupont',
      duration: '20h',
      level: 'Débutant',
      status: 'active',
      enrolledStudents: 45,
      totalChapters: 10,
      completionRate: 78,
      category: 'Code de la Route',
      createdDate: '2024-01-15',
      chapters: [
        { id: 1, title: 'Introduction au Code', duration: '2h', completed: true },
        { id: 2, title: 'Les panneaux de signalisation', duration: '3h', completed: true },
        { id: 3, title: 'Les règles de priorité', duration: '2h', completed: false },
      ],
    },
    {
      id: 2,
      title: 'Conduite Pratique - Initiation',
      description: 'Premiers pas en conduite automobile',
      instructor: 'Marie Martin',
      duration: '30h',
      level: 'Débutant',
      status: 'active',
      enrolledStudents: 32,
      totalChapters: 15,
      completionRate: 65,
      category: 'Conduite Pratique',
      createdDate: '2024-01-20',
      chapters: [
        { id: 1, title: 'Découverte du véhicule', duration: '2h', completed: true },
        { id: 2, title: 'Démarrage et arrêt', duration: '3h', completed: false },
      ],
    },
    {
      id: 3,
      title: 'Conduite Défensive',
      description: 'Techniques avancées de conduite sécuritaire',
      instructor: 'Pierre Dubois',
      duration: '15h',
      level: 'Avancé',
      status: 'active',
      enrolledStudents: 18,
      totalChapters: 8,
      completionRate: 82,
      category: 'Conduite Avancée',
      createdDate: '2024-02-01',
      chapters: [],
    },
    {
      id: 4,
      title: 'Code de la Route - Niveau 2',
      description: 'Approfondissement des connaissances du code',
      instructor: 'Jean Dupont',
      duration: '25h',
      level: 'Intermédiaire',
      status: 'draft',
      enrolledStudents: 0,
      totalChapters: 12,
      completionRate: 0,
      category: 'Code de la Route',
      createdDate: '2024-02-10',
      chapters: [],
    },
  ]);

  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'draft' | 'archived'>('all');
  const [filterLevel, setFilterLevel] = useState<'all' | 'Débutant' | 'Intermédiaire' | 'Avancé'>('all');
  const [studentSearchTerm, setStudentSearchTerm] = useState('');
  const [selectedStudents, setSelectedStudents] = useState<number[]>([]);

  const [courseFormData, setCourseFormData] = useState({
    title: '',
    description: '',
    instructor: '',
    duration: '',
    level: 'Débutant' as 'Débutant' | 'Intermédiaire' | 'Avancé',
    status: 'draft' as 'active' | 'draft' | 'archived',
    category: '',
  });

  // Liste des étudiants disponibles (simulated data)
  const availableStudents = [
    { id: 1, name: 'Alice Martin', email: 'alice.martin@example.com' },
    { id: 2, name: 'Bob Dupont', email: 'bob.dupont@example.com' },
    { id: 3, name: 'Claire Bernard', email: 'claire.bernard@example.com' },
    { id: 4, name: 'David Petit', email: 'david.petit@example.com' },
    { id: 5, name: 'Emma Lefebvre', email: 'emma.lefebvre@example.com' },
    { id: 6, name: 'François Moreau', email: 'francois.moreau@example.com' },
    { id: 7, name: 'Sophie Laurent', email: 'sophie.laurent@example.com' },
    { id: 8, name: 'Lucas Simon', email: 'lucas.simon@example.com' },
  ];

  const stats = [
    {
      icon: MdSchool,
      label: 'Total Cours',
      value: courses.length,
      color: '#f59e0b',
    },
    {
      icon: MdPeople,
      label: 'Étudiants Inscrits',
      value: courses.reduce((sum, course) => sum + course.enrolledStudents, 0),
      color: '#3b82f6',
    },
    {
      icon: MdBook,
      label: 'Chapitres Totaux',
      value: courses.reduce((sum, course) => sum + course.totalChapters, 0),
      color: '#10b981',
    },
    {
      icon: MdTrendingUp,
      label: 'Taux Moyen Complétion',
      value: `${Math.round(courses.reduce((sum, course) => sum + course.completionRate, 0) / courses.length)}%`,
      color: '#8b5cf6',
    },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || course.status === filterStatus;
    const matchesLevel = filterLevel === 'all' || course.level === filterLevel;

    return matchesSearch && matchesStatus && matchesLevel;
  });

  const handleAddCourse = () => {
    setCourseFormData({
      title: '',
      description: '',
      instructor: '',
      duration: '',
      level: 'Débutant',
      status: 'draft',
      category: '',
    });
    setSelectedCourse(null);
    setShowCourseModal(true);
  };

  const handleEditCourse = (course: Course) => {
    setCourseFormData({
      title: course.title,
      description: course.description,
      instructor: course.instructor,
      duration: course.duration,
      level: course.level,
      status: course.status,
      category: course.category,
    });
    setSelectedCourse(course);
    setShowCourseModal(true);
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCourse) {
      // Modifier un cours existant
      setCourses(
        courses.map((c) =>
          c.id === selectedCourse.id
            ? { ...c, ...courseFormData }
            : c
        )
      );
    } else {
      // Créer un nouveau cours
      const newCourse: Course = {
        id: Math.max(...courses.map((c) => c.id)) + 1,
        ...courseFormData,
        enrolledStudents: 0,
        totalChapters: 0,
        completionRate: 0,
        chapters: [],
        createdDate: new Date().toISOString().split('T')[0],
      };
      setCourses([...courses, newCourse]);
    }
    setShowCourseModal(false);
  };

  const handleDeleteCourse = (courseId: number) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce cours ?')) {
      setCourses(courses.filter((c) => c.id !== courseId));
    }
  };

  const handleViewDetails = (course: Course) => {
    setSelectedCourse(course);
    setShowDetailModal(true);
  };

  const handleAssignStudents = (course: Course) => {
    setSelectedCourse(course);
    setSelectedStudents([]);
    setStudentSearchTerm('');
    setShowAssignModal(true);
  };

  const filteredStudents = availableStudents.filter((student) =>
    student.name.toLowerCase().includes(studentSearchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(studentSearchTerm.toLowerCase())
  );

  const handleToggleStudent = (studentId: number) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleConfirmAssignment = () => {
    if (selectedCourse && selectedStudents.length > 0) {
      setCourses(
        courses.map((c) =>
          c.id === selectedCourse.id
            ? { ...c, enrolledStudents: c.enrolledStudents + selectedStudents.length }
            : c
        )
      );
      setShowAssignModal(false);
      setSelectedStudents([]);
      setStudentSearchTerm('');
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'active':
        return 'badge-active';
      case 'draft':
        return 'badge-draft';
      case 'archived':
        return 'badge-archived';
      default:
        return '';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Actif';
      case 'draft':
        return 'Brouillon';
      case 'archived':
        return 'Archivé';
      default:
        return status;
    }
  };

  return (
    <div className="course-management">
      {/* Header */}
      <div className="page-header">
        <div className="header-left">
          <h1>Gestion des Cours</h1>
          <p>Créez et gérez les cours de votre école de conduite</p>
        </div>
        <button className="btn-primary" onClick={handleAddCourse}>
          <MdAdd /> Nouveau Cours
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
            placeholder="Rechercher un cours ou instructeur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value as any)}>
          <option value="all">Tous les statuts</option>
          <option value="active">Actif</option>
          <option value="draft">Brouillon</option>
          <option value="archived">Archivé</option>
        </select>
        <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value as any)}>
          <option value="all">Tous les niveaux</option>
          <option value="Débutant">Débutant</option>
          <option value="Intermédiaire">Intermédiaire</option>
          <option value="Avancé">Avancé</option>
        </select>
      </div>

      {/* Courses Grid */}
      <div className="courses-grid">
        {filteredCourses.map((course) => (
          <div key={course.id} className="course-card">
            <div className="course-card-header">
              <div className="course-category">{course.category}</div>
              <span className={`badge ${getStatusBadgeClass(course.status)}`}>
                {getStatusLabel(course.status)}
              </span>
            </div>

            <h3 className="course-title">{course.title}</h3>
            <p className="course-description">{course.description}</p>

            <div className="course-meta">
              <div className="course-meta-item">
                <MdPeople />
                <span>{course.enrolledStudents} étudiants</span>
              </div>
              <div className="course-meta-item">
                <MdBook />
                <span>{course.totalChapters} chapitres</span>
              </div>
            </div>

            <div className="course-instructor">
              <strong>Instructeur:</strong> {course.instructor}
            </div>

            <div className="course-progress">
              <div className="progress-info">
                <span>Progression moyenne</span>
                <span>{course.completionRate}%</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${course.completionRate}%` }}
                />
              </div>
            </div>

            <div className="course-card-footer">
              <button
                className="btn-icon"
                onClick={() => handleViewDetails(course)}
                title="Voir détails"
              >
                <MdVisibility />
              </button>
              <button
                className="btn-icon"
                onClick={() => handleAssignStudents(course)}
                title="Assigner étudiants"
              >
                <MdPersonAdd />
              </button>
              <button
                className="btn-icon"
                onClick={() => handleEditCourse(course)}
                title="Modifier"
              >
                <MdEdit />
              </button>
              <button
                className="btn-icon btn-danger"
                onClick={() => handleDeleteCourse(course.id)}
                title="Supprimer"
              >
                <MdDelete />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="no-data">
          <MdSchool />
          <p>Aucun cours trouvé</p>
        </div>
      )}

      {/* Course Modal (Add/Edit) */}
      {showCourseModal && (
        <div className="modal-overlay" onClick={() => setShowCourseModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedCourse ? 'Modifier le cours' : 'Nouveau cours'}</h2>
              <button className="btn-close" onClick={() => setShowCourseModal(false)}>
                <MdClose />
              </button>
            </div>

            <form onSubmit={handleSaveCourse}>
              <div className="form-group">
                <label>Titre du cours</label>
                <input
                  type="text"
                  value={courseFormData.title}
                  onChange={(e) =>
                    setCourseFormData({ ...courseFormData, title: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={courseFormData.description}
                  onChange={(e) =>
                    setCourseFormData({ ...courseFormData, description: e.target.value })
                  }
                  rows={3}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Catégorie</label>
                  <input
                    type="text"
                    value={courseFormData.category}
                    onChange={(e) =>
                      setCourseFormData({ ...courseFormData, category: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Instructeur</label>
                  <input
                    type="text"
                    value={courseFormData.instructor}
                    onChange={(e) =>
                      setCourseFormData({ ...courseFormData, instructor: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Durée</label>
                  <input
                    type="text"
                    placeholder="Ex: 20h"
                    value={courseFormData.duration}
                    onChange={(e) =>
                      setCourseFormData({ ...courseFormData, duration: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Niveau</label>
                  <select
                    value={courseFormData.level}
                    onChange={(e) =>
                      setCourseFormData({
                        ...courseFormData,
                        level: e.target.value as any,
                      })
                    }
                  >
                    <option value="Débutant">Débutant</option>
                    <option value="Intermédiaire">Intermédiaire</option>
                    <option value="Avancé">Avancé</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Statut</label>
                <select
                  value={courseFormData.status}
                  onChange={(e) =>
                    setCourseFormData({ ...courseFormData, status: e.target.value as any })
                  }
                >
                  <option value="draft">Brouillon</option>
                  <option value="active">Actif</option>
                  <option value="archived">Archivé</option>
                </select>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowCourseModal(false)}>
                  Annuler
                </button>
                <button type="submit" className="btn-primary">
                  {selectedCourse ? 'Enregistrer' : 'Créer le cours'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Course Detail Modal */}
      {showDetailModal && selectedCourse && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(false)}>
          <div className="modal-content modal-large" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedCourse.title}</h2>
              <button className="btn-close" onClick={() => setShowDetailModal(false)}>
                <MdClose />
              </button>
            </div>

            <div className="detail-content">
              <div className="detail-section">
                <h3>Informations générales</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <strong>Catégorie:</strong> {selectedCourse.category}
                  </div>
                  <div className="detail-item">
                    <strong>Instructeur:</strong> {selectedCourse.instructor}
                  </div>
                  <div className="detail-item">
                    <strong>Durée:</strong> {selectedCourse.duration}
                  </div>
                  <div className="detail-item">
                    <strong>Niveau:</strong> {selectedCourse.level}
                  </div>
                  <div className="detail-item">
                    <strong>Étudiants inscrits:</strong> {selectedCourse.enrolledStudents}
                  </div>
                  <div className="detail-item">
                    <strong>Date de création:</strong> {selectedCourse.createdDate}
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>Description</h3>
                <p>{selectedCourse.description}</p>
              </div>

              {selectedCourse.chapters.length > 0 && (
                <div className="detail-section">
                  <h3>Chapitres ({selectedCourse.chapters.length})</h3>
                  <div className="chapters-list">
                    {selectedCourse.chapters.map((chapter) => (
                      <div key={chapter.id} className="chapter-item">
                        <div className="chapter-info">
                          <MdBook />
                          <div>
                            <div className="chapter-title">{chapter.title}</div>
                            <div className="chapter-duration">{chapter.duration}</div>
                          </div>
                        </div>
                        {chapter.completed ? (
                          <MdCheckCircle className="chapter-completed" />
                        ) : (
                          <MdPlayArrow className="chapter-pending" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="detail-section">
                <h3>Statistiques de progression</h3>
                <div className="progress-stats">
                  <div className="progress-stat-item">
                    <div className="progress-stat-value">{selectedCourse.completionRate}%</div>
                    <div className="progress-stat-label">Taux de complétion moyen</div>
                  </div>
                  <div className="progress-stat-item">
                    <div className="progress-stat-value">{selectedCourse.enrolledStudents}</div>
                    <div className="progress-stat-label">Étudiants actifs</div>
                  </div>
                  <div className="progress-stat-item">
                    <div className="progress-stat-value">{selectedCourse.totalChapters}</div>
                    <div className="progress-stat-label">Chapitres totaux</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assign Students Modal */}
      {showAssignModal && selectedCourse && (
        <div className="modal-overlay" onClick={() => setShowAssignModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Assigner des étudiants</h2>
              <button className="btn-close" onClick={() => setShowAssignModal(false)}>
                <MdClose />
              </button>
            </div>

            <div className="assign-content">
              <p>
                Cours: <strong>{selectedCourse.title}</strong>
              </p>
              <p>
                Étudiants actuellement inscrits: <strong>{selectedCourse.enrolledStudents}</strong>
              </p>

              <div className="form-group">
                <label>Rechercher des étudiants</label>
                <div className="search-box">
                  <MdSearch />
                  <input
                    type="text"
                    placeholder="Nom ou email de l'étudiant..."
                    value={studentSearchTerm}
                    onChange={(e) => setStudentSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="students-list">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <div key={student.id} className="student-item">
                      <input
                        type="checkbox"
                        id={`student-${student.id}`}
                        checked={selectedStudents.includes(student.id)}
                        onChange={() => handleToggleStudent(student.id)}
                      />
                      <label htmlFor={`student-${student.id}`} className="student-info">
                        <div className="student-avatar">
                          {student.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="student-details">
                          <div className="student-name">{student.name}</div>
                          <div className="student-email">{student.email}</div>
                        </div>
                      </label>
                    </div>
                  ))
                ) : (
                  <p className="info-text">Aucun étudiant trouvé</p>
                )}
              </div>

              {selectedStudents.length > 0 && (
                <div className="selected-info">
                  {selectedStudents.length} étudiant(s) sélectionné(s)
                </div>
              )}

              <div className="modal-actions">
                <button className="btn-secondary" onClick={() => setShowAssignModal(false)}>
                  Annuler
                </button>
                <button
                  className="btn-primary"
                  onClick={handleConfirmAssignment}
                  disabled={selectedStudents.length === 0}
                >
                  Assigner {selectedStudents.length > 0 ? `(${selectedStudents.length})` : ''}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseManagement;
