import fs from 'fs';
import path from 'path';
import type { 
  PersonalInfo, 
  Experience, 
  Project, 
  Skill, 
  Education, 
  Certification, 
  Organization,
  PortfolioData 
} from '@/types';

// Parse CV text file into structured data
export function parseCVData(cvText: string): Partial<PortfolioData> {
  const lines = cvText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  const data: Partial<PortfolioData> = {
    personalInfo: parsePersonalInfo(lines),
    experience: parseExperience(lines),
    projects: parseProjects(lines),
    skills: parseSkills(lines),
    education: parseEducation(lines),
    certifications: parseCertifications(lines),
    organizations: parseOrganizations(lines),
    summary: parseSummary(lines),
  };

  return data;
}

function parsePersonalInfo(lines: string[]): PersonalInfo {
  // Parse name, title, and contact info from first few lines
  const personalInfo: PersonalInfo = {
    name: '',
    title: '',
    email: '',
    phone: '',
    github: '',
    linkedin: '',
  };

  lines.forEach((line, index) => {
    if (index === 0) {
      personalInfo.name = line; // First line is name
    } else if (index === 1) {
      personalInfo.title = line; // Second line is title
    } else if (index === 2) {
      // Parse contact info line
      const parts = line.split('|').map(part => part.trim());
      parts.forEach(part => {
        if (part.includes('@')) personalInfo.email = part;
        else if (part.includes('github.com')) personalInfo.github = part;
        else if (part.includes('linkedin.com')) personalInfo.linkedin = part;
        else if (/^\d+$/.test(part.replace(/\D/g, ''))) personalInfo.phone = part;
      });
    }
  });

  return personalInfo;
}

function parseSummary(lines: string[]): string {
  let summary = '';
  let inSummarySection = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === 'PROFESSIONAL SUMMARY') {
      inSummarySection = true;
      continue;
    }
    
    if (inSummarySection && line && !line.startsWith('EXPERIENCE')) {
      summary += line + ' ';
    } else if (inSummarySection && line === 'EXPERIENCE') {
      break;
    }
  }
  
  return summary.trim();
}

function parseExperience(lines: string[]): Experience[] {
  const experiences: Experience[] = [];
  let currentExp: Partial<Experience> = {};
  let inExperienceSection = false;
  let collectingDescription = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === 'EXPERIENCE') {
      inExperienceSection = true;
      continue;
    }
    
    if (inExperienceSection && line === 'PROJECTS') {
      break;
    }
    
    if (inExperienceSection) {
      // Look for job title lines (lines without dates)
      if (line && !line.includes('–') && !line.startsWith('–') && !line.includes('20')) {
        // Save previous experience if exists
        if (currentExp.title && currentExp.company) {
          experiences.push(currentExp as Experience);
        }
        
        currentExp = {
          id: `exp-${experiences.length + 1}`,
          title: line,
          description: [],
          technologies: [],
        };
      }
      
      // Look for date lines (contains "–" between dates)
      else if (line.includes('–') && line.includes('20')) {
        currentExp.period = line;
      }
      
      // Look for company lines (lines after date)
      else if (currentExp.period && !currentExp.company && line) {
        currentExp.company = line;
      }
      
      // Look for bullet points (start with –)
      else if (line.startsWith('–')) {
        if (!currentExp.description) currentExp.description = [];
        currentExp.description.push(line.substring(1).trim());
      }
    }
  }
  
  // Add the last experience
  if (currentExp.title && currentExp.company) {
    experiences.push(currentExp as Experience);
  }
  
  return experiences;
}

function parseProjects(lines: string[]): Project[] {
  const projects: Project[] = [];
  let currentProject: Partial<Project> = {};
  let inProjectsSection = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === 'PROJECTS') {
      inProjectsSection = true;
      continue;
    }
    
    if (inProjectsSection && line === 'EDUCATION') {
      break;
    }
    
    if (inProjectsSection) {
      // Project title lines (contain "|" with technologies)
      if (line.includes('|')) {
        // Save previous project if exists
        if (currentProject.title) {
          projects.push(currentProject as Project);
        }
        
        const [title, techString] = line.split('|').map(s => s.trim());
        const technologies = techString.split(',').map(t => t.trim());
        
        currentProject = {
          id: `proj-${projects.length + 1}`,
          title: title,
          technologies: technologies,
          description: '',
          longDescription: '',
          features: [],
        };
      }
      
      // Project description lines (start with –)
      else if (line.startsWith('–') && currentProject.title) {
        if (!currentProject.features) currentProject.features = [];
        currentProject.features.push(line.substring(1).trim());
        
        // First feature becomes short description
        if (currentProject.features.length === 1) {
          currentProject.description = line.substring(1).trim();
        }
        
        // All features become long description
        if (currentProject.features.length > 0) {
          currentProject.longDescription = currentProject.features.join('. ');
        }
      }
    }
  }
  
  // Add the last project
  if (currentProject.title) {
    projects.push(currentProject as Project);
  }
  
  return projects;
}

function parseSkills(lines: string[]): Skill[] {
  const skills: Skill[] = [];
  let inSkillsSection = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === 'TECHNICAL SKILLS') {
      inSkillsSection = true;
      continue;
    }
    
    if (inSkillsSection && line === 'ORGANIZATION') {
      break;
    }
    
    if (inSkillsSection && line) {
      // Parse skills from lines like "Languages: Python, Java, PHP, JavaScript"
      if (line.includes(':')) {
        const [category, items] = line.split(':').map(s => s.trim());
        const categoryType = category.toLowerCase().includes('language') ? 'language' :
                           category.toLowerCase().includes('framework') ? 'framework' :
                           category.toLowerCase().includes('database') ? 'tool' : 'tool';
        
        const skillNames = items.split('|').flatMap(item => 
          item.split(',').map(s => s.trim()).filter(s => s.length > 0)
        );
        
        skillNames.forEach((skillName, index) => {
          skills.push({
            id: `skill-${skills.length + 1}`,
            name: skillName,
            category: categoryType,
            level: 7 + Math.floor(Math.random() * 3), // Random level 7-9 for demonstration
          });
        });
      }
    }
  }
  
  return skills;
}

function parseEducation(lines: string[]): Education {
  const education: Education = {
    degree: '',
    institution: '',
    period: '',
    focus: [],
  };
  
  let inEducationSection = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === 'EDUCATION') {
      inEducationSection = true;
      continue;
    }
    
    if (inEducationSection && line === 'TECHNICAL SKILLS') {
      break;
    }
    
    if (inEducationSection) {
      // Degree line
      if (!education.degree && line) {
        education.degree = line;
      }
      // Period line (contains "–")
      else if (line.includes('–')) {
        education.period = line;
      }
      // Institution line (contains "University")
      else if (line.includes('University') || line.includes('Telkom')) {
        education.institution = line;
      }
      // Focus line (contains "Focus:")
      else if (line.includes('Focus:')) {
        const focusPart = line.split('Focus:')[1]?.trim();
        if (focusPart) {
          education.focus = focusPart.split(',').map(f => f.trim());
        }
      }
    }
  }
  
  return education;
}

function parseCertifications(lines: string[]): Certification[] {
  const certifications: Certification[] = [];
  let inCertSection = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === 'CERTIFICATIONS') {
      inCertSection = true;
      continue;
    }
    
    if (inCertSection && line === '') { // End of file character
      break;
    }
    
    if (inCertSection && line) {
      certifications.push({
        name: line,
        issuer: 'Dicoding', // Assuming Dicoding from CV
        date: '2025',
        url: 'https://www.dicoding.com/certificates/example',
      });
    }
  }
  
  return certifications;
}

function parseOrganizations(lines: string[]): Organization[] {
  const organizations: Organization[] = [];
  let currentOrg: Partial<Organization> = {};
  let inOrgSection = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    if (line === 'ORGANIZATION') {
      inOrgSection = true;
      continue;
    }
    
    if (inOrgSection && line === 'CERTIFICATIONS') {
      break;
    }
    
    if (inOrgSection) {
      // Role line (contains "–")
      if (line.includes('–')) {
        // Save previous org if exists
        if (currentOrg.role) {
          organizations.push(currentOrg as Organization);
        }
        
        const [role, period] = line.split('–').map(s => s.trim());
        currentOrg = {
          role: role.replace('–', '').trim(),
          organization: '',
          period: period,
          description: [],
        };
      }
      
      // Organization name line (after role)
      else if (currentOrg.role && !currentOrg.organization && line) {
        currentOrg.organization = line;
      }
      
      // Description lines (start with –)
      else if (line.startsWith('–') && currentOrg.role) {
        if (!currentOrg.description) currentOrg.description = [];
        currentOrg.description.push(line.substring(1).trim());
      }
    }
  }
  
  // Add the last organization
  if (currentOrg.role) {
    organizations.push(currentOrg as Organization);
  }
  
  return organizations;
}

// Parse skills from skill.txt
export function parseDesignSkills(skillsText: string): string[] {
  return skillsText.split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0 && !line.startsWith('#'))
    .map(line => {
      // Extract skill name from URL
      if (line.includes('github.com/')) {
        const parts = line.split('/');
        return parts[parts.length - 1]?.replace(/-/g, ' ') || line;
      }
      return line;
    });
}

// Main function to load and parse all data
export async function loadPortfolioData(): Promise<PortfolioData> {
  try {
    // Read CV data
    const cvPath = path.join(process.cwd(), 'data', 'CV-AlbiyanaAkbarDafaPradipa.txt');
    const cvText = fs.readFileSync(cvPath, 'utf-8');
    
    // Read design skills
    const skillsPath = path.join(process.cwd(), 'data', 'skill.txt');
    const skillsText = fs.readFileSync(skillsPath, 'utf-8');
    
    // Parse data
    const cvData = parseCVData(cvText);
    const designSkills = parseDesignSkills(skillsText);
    
    // Combine into complete portfolio data
    const portfolioData: PortfolioData = {
      personalInfo: cvData.personalInfo!,
      summary: cvData.summary || '',
      experience: cvData.experience || [],
      projects: cvData.projects || [],
      skills: cvData.skills || [],
      education: cvData.education!,
      certifications: cvData.certifications || [],
      organizations: cvData.organizations || [],
      designSkills,
    };
    
    return portfolioData;
  } catch (error) {
    console.error('Error loading portfolio data:', error);
    throw error;
  }
}